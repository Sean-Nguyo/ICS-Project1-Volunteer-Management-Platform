<?php

namespace App\Http\Controllers;

use App\Models\Engagement;
use App\Models\NgoProfile;
use App\Models\Opportunity;
use App\Models\VolunteerProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EngagementController extends Controller
{
    private const MAX_CONCURRENT_ENGAGEMENTS = 3;

    // Volunteer applies to an opportunity
    public function store(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'opportunity_id' => 'required|exists:opportunities,id',
        ]);

        $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();

        if (!$volunteerProfile) {
            return response()->json(['error' => 'Volunteer profile not found.'], 403);
        }

        $opportunity = Opportunity::findOrFail($request->opportunity_id);

        if ($opportunity->isFull()) {
            return response()->json(['error' => 'This opportunity is full.'], 422);
        }

        if ($this->hasReachedConcurrentEngagementLimit($volunteerProfile->id)) {
            return response()->json([
                'error' => 'You can only have up to 3 applied or active engagements at a time.',
            ], 422);
        }

        $existing = Engagement::where('volunteer_id', $volunteerProfile->id)
            ->where('opportunity_id', $opportunity->id)
            ->whereNotIn('status', ['withdrawn', 'rejected'])
            ->first();

        if ($existing) {
            return response()->json(['error' => 'You have already applied.'], 422);
        }

        $engagement = Engagement::create([
            'volunteer_id'   => $volunteerProfile->id,
            'opportunity_id' => $opportunity->id,
            'status'         => 'applied',
        ]);

        return response()->json($engagement, 201);
    }

    // Volunteer sees their engagements
public function myEngagements(Request $request)
{
    $user = $request->user();
    $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();

    if (!$volunteerProfile) {
        return response()->json([]);
    }

    $engagements = Engagement::with(['opportunity.ngo', 'briefingDocs'])
        ->where('volunteer_id', $volunteerProfile->id)
        ->where('status', '!=', 'withdrawn')
        ->latest()
        ->get();

    return response()->json($engagements);
}

    // NGO sees applications for their opportunities
    public function ngoApplications(Request $request)
    {
        $user = $request->user();
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile) {
            return response()->json([]);
        }

        $engagements = Engagement::with(['volunteer.user', 'opportunity'])
            ->whereHas('opportunity', function ($q) use ($ngoProfile) {
                $q->where('ngo_id', $ngoProfile->id);
            })
            ->where('status', '!=', 'withdrawn')
            ->latest()
            ->get();

        return response()->json($engagements);
    }

    // NGO updates application status
    public function updateStatus(Request $request, Engagement $engagement)
    {
        $user = $request->user();
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile || $engagement->opportunity->ngo_id !== $ngoProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $request->validate([
            'status' => 'required|in:accepted,rejected,briefed,active,completed',
        ]);

        if (
            $request->status === 'active'
            && !in_array($engagement->status, ['applied', 'active'], true)
            && $this->hasReachedConcurrentEngagementLimit($engagement->volunteer_id)
        ) {
            return response()->json([
                'error' => 'Volunteer has reached the maximum of 3 applied or active engagements.',
            ], 422);
        }

        $timestamps = [
            'accepted' => 'accepted_at',
            'briefed'  => 'briefed_at',
            'active'   => 'started_at',
            'completed' => 'completed_at',
        ];

        $update = ['status' => $request->status];
        if (isset($timestamps[$request->status])) {
            $update[$timestamps[$request->status]] = now();
        }

        $engagement->update($update);

        return response()->json($engagement);
    }

    // Volunteer withdraws
    public function withdraw(Request $request, Engagement $engagement)
    {
        $user = $request->user();
        $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();

        if (!$volunteerProfile || $engagement->volunteer_id !== $volunteerProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        if (!in_array($engagement->status, ['applied', 'accepted', 'briefed'], true)) {
            return response()->json([
                'error' => 'Only pending engagements can be withdrawn.',
            ], 422);
        }

        $engagement->delete();

        return response()->json(['message' => 'Application withdrawn.']);
    }
    public function submitFeedback(Request $request, Engagement $engagement)
{
    $user = $request->user();

    $request->validate([
        'rating'  => 'required|integer|min:1|max:5',
        'comment' => 'nullable|string',
        'type'    => 'required|in:volunteer,ngo',
    ]);

    if ($request->type === 'volunteer') {
        // Volunteer rating the NGO
        $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();
        if (!$volunteerProfile || $engagement->volunteer_id !== $volunteerProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }
        $engagement->update([
            'volunteer_rating'   => $request->rating,
            'volunteer_feedback' => $request->comment,
        ]);
    } else {
        // NGO rating the volunteer
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();
        if (!$ngoProfile || $engagement->opportunity->ngo_id !== $ngoProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }
        $engagement->update([
            'ngo_rating'   => $request->rating,
            'ngo_feedback' => $request->comment,
        ]);
    }

    return response()->json($engagement);
}
public function logHours(Request $request, Engagement $engagement)
{
    $user = $request->user();
    $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();

    if (!$volunteerProfile || $engagement->volunteer_id !== $volunteerProfile->id) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    $request->validate([
        'hours' => 'required|integer|min:1|max:24',
        'note'  => 'nullable|string|max:500',
    ]);

    $engagement->update([
        'hours_pending' => $request->hours,
        'hours_note'    => $request->note,
        'hours_status'  => 'pending',
    ]);

    return response()->json($engagement);
}

public function approveHours(Request $request, Engagement $engagement)
{
    $user = $request->user();
    $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

    if (!$ngoProfile || $engagement->opportunity->ngo_id !== $ngoProfile->id) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    $engagement->update([
        'hours_logged'  => ($engagement->hours_logged ?? 0) + $engagement->hours_pending,
        'hours_pending' => null,
        'hours_note'    => null,
        'hours_status'  => 'approved',
    ]);

    return response()->json($engagement);
}

public function rejectHours(Request $request, Engagement $engagement)
{
    $user = $request->user();
    $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

    if (!$ngoProfile || $engagement->opportunity->ngo_id !== $ngoProfile->id) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    $engagement->update([
        'hours_pending' => null,
        'hours_note'    => null,
        'hours_status'  => 'none',
    ]);

    return response()->json($engagement);
}
public function uploadBriefing(Request $request, Engagement $engagement)
{
    $user = $request->user();
    $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

    if (!$ngoProfile || $engagement->opportunity->ngo_id !== $ngoProfile->id) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    $validator = Validator::make($request->all(), [
        'document' => 'required|file|mimes:pdf,doc,docx|max:5120',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'error' => 'Invalid briefing document.',
            'errors' => $validator->errors(),
        ], 422);
    }

    $path = $request->file('document')->store('briefing-docs', 'public');
    $originalName = $request->file('document')->getClientOriginalName();

    $doc = \App\Models\BriefingDoc::create([
        'engagement_id' => $engagement->id,
        'file_path'     => $path,
        'original_name' => $originalName,
    ]);

    $engagement->update(['status' => 'briefed', 'briefed_at' => now()]);

    return response()->json($doc, 201);
}

public function downloadBriefing(Request $request, Engagement $engagement, \App\Models\BriefingDoc $doc)
{
    $user = $request->user();
    $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();
    $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

    $isVolunteer = $volunteerProfile && $engagement->volunteer_id === $volunteerProfile->id;
    $isNgo = $ngoProfile && $engagement->opportunity->ngo_id === $ngoProfile->id;

    if (!$isVolunteer && !$isNgo) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    return \Storage::disk('public')->download($doc->file_path, $doc->original_name);
}
public function confirmStart(Request $request, Engagement $engagement)
{
    $user = $request->user();
    $volunteerProfile = VolunteerProfile::where('user_id', $user->id)->first();

    if (!$volunteerProfile || $engagement->volunteer_id !== $volunteerProfile->id) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }

    if ($engagement->status !== 'briefed') {
        return response()->json(['error' => 'Engagement is not in briefed status.'], 422);
    }

    if ($this->hasReachedConcurrentEngagementLimit($volunteerProfile->id)) {
        return response()->json([
            'error' => 'You can only have up to 3 applied or active engagements at a time.',
        ], 422);
    }

    $engagement->update([
        'status'     => 'active',
        'started_at' => now(),
    ]);

    return response()->json($engagement);
}

private function hasReachedConcurrentEngagementLimit(int $volunteerProfileId): bool
{
    $concurrentCount = Engagement::query()
        ->where('volunteer_id', $volunteerProfileId)
        ->whereIn('status', ['applied', 'active'])
        ->count();

    return $concurrentCount >= self::MAX_CONCURRENT_ENGAGEMENTS;
}
}
