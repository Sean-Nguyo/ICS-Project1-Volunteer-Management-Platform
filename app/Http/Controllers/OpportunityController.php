<?php

namespace App\Http\Controllers;

use App\Models\Opportunity;
use App\Models\NgoProfile;
use App\Models\Skill;
use Illuminate\Http\Request;
use App\Models\Engagement;
use Inertia\Inertia;

class OpportunityController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'ngo') {
            $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

            $opportunities = $ngoProfile
                ? Opportunity::with('skills')
                    ->where('ngo_id', $ngoProfile->id)
                    ->latest()
                    ->get()
                : collect();

            return response()->json($opportunities);
        }

        // Volunteers see all published opportunities
$opportunities = Opportunity::with(['ngo', 'skills'])
    ->where('status', 'Published')
    ->latest()
    ->get();

// Add NGO rating to each opportunity
$opportunities = $opportunities->map(function ($opp) use ($user) {
    $ratings = Engagement::where('opportunity_id', $opp->id)
        ->whereNotNull('volunteer_rating')
        ->pluck('volunteer_rating');

    $opp->ngo_avg_rating = $ratings->count() > 0 ? round($ratings->avg(), 1) : null;
    $opp->ngo_review_count = $ratings->count();

    $ngoOpportunityIds = Opportunity::where('ngo_id', $opp->ngo_id)->pluck('id');
    $opp->ngo_volunteers_count = Engagement::whereIn('opportunity_id', $ngoOpportunityIds)
        ->whereIn('status', ['active', 'completed'])
        ->distinct('volunteer_id')
        ->count('volunteer_id');
    
    // Capacity tracking based on accepted volunteers only.
$filledSpots = Engagement::where('opportunity_id', $opp->id)
    ->whereIn('status', ['accepted', 'briefed', 'active', 'completed'])
    ->distinct('volunteer_id')
    ->count('volunteer_id');

$opp->filled_spots = $filledSpots;
$opp->spots_remaining = $opp->capacity ? max(0, $opp->capacity - $filledSpots) : null;
$opp->is_full = $opp->capacity ? $filledSpots >= $opp->capacity : false;

// Skill match score
// Full matching engine score
$volunteerProfile = \App\Models\VolunteerProfile::with('skills')
    ->where('user_id', $user->id)
    ->first();

if ($volunteerProfile) {
    $engine = new \App\Services\MatchingEngine();
    $scores = $engine->computeScore($volunteerProfile, $opp);
    $opp->match_score        = $scores['match_score'];
    $opp->skill_score        = $scores['skill_score'];
    $opp->availability_score = $scores['availability_score'];
    $opp->location_score     = $scores['location_score'];
} else {
    $opp->match_score = null;
}
    return $opp;
});
$opportunities = $opportunities->sortByDesc('match_score')->values();

return response()->json($opportunities);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'location'    => 'required|string|max:255',
            'country'     => 'required|string|max:255',
            'starts_at'   => 'required|date',
            'ends_at'     => 'required|date|after:starts_at',
            'capacity'    => 'nullable|integer|min:1',
            'skills'      => 'nullable|array',
            'skills.*'    => 'string|max:255',
            'schedule'    => 'nullable|array',
            'status'      => 'in:Draft,Published',
        ]);

        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile) {
            return response()->json(['error' => 'NGO profile not found. Please create your NGO profile first.'], 403);
        }

        $opportunity = Opportunity::create([
            'ngo_id'      => $ngoProfile->id,
            'title'       => $request->title,
            'description' => $request->description,
            'location'    => $request->location,
            'country'     => $request->country,
            'starts_at'   => $request->starts_at,
            'ends_at'     => $request->ends_at,
            'capacity'    => $request->capacity,
            'schedule'    => $request->schedule ?? [],
            'status'      => $request->status ?? 'Draft',
        ]);
// Sync skills
if ($request->has('skills') && is_array($request->skills)) {
    $skillIds = \App\Models\Skill::whereIn('name', $request->skills)->pluck('id');
    $opportunity->skills()->sync($skillIds);
}
        $selectedSkills = collect($request->input('skills', []))
            ->filter(fn($skill) => is_string($skill) && trim($skill) !== '')
            ->map(fn($skill) => trim($skill))
            ->unique()
            ->values();

        $skillIds = $selectedSkills
            ->map(fn($skill) => Skill::firstOrCreate(
                ['name' => $skill],
                ['category' => 'General']
            )->id)
            ->values();

        $opportunity->skills()->sync($skillIds);

        return response()->json($opportunity->load('skills'), 201);
    }

    public function update(Request $request, Opportunity $opportunity)
    {
        $user = $request->user();
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile || $opportunity->ngo_id !== $ngoProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'location'    => 'required|string|max:255',
            'country'     => 'required|string|max:255',
            'starts_at'   => 'required|date',
            'ends_at'     => 'required|date|after:starts_at',
            'capacity'    => 'nullable|integer|min:1',
            'skills'      => 'nullable|array',
            'skills.*'    => 'string|max:255',
            'schedule'    => 'nullable|array',
            'status'      => 'in:Draft,Published,Cancelled,Completed',
        ]);

        $opportunity->update($request->only([
            'title', 'description', 'location', 'country',
            'starts_at', 'ends_at', 'capacity', 'schedule', 'status',
        ]));

        $selectedSkills = collect($request->input('skills', []))
            ->filter(fn($skill) => is_string($skill) && trim($skill) !== '')
            ->map(fn($skill) => trim($skill))
            ->unique()
            ->values();

        $skillIds = $selectedSkills
            ->map(fn($skill) => Skill::firstOrCreate(
                ['name' => $skill],
                ['category' => 'General']
            )->id)
            ->values();

        $opportunity->skills()->sync($skillIds);

        return response()->json($opportunity->load('skills'));
    }

    public function updateStatus(Request $request, Opportunity $opportunity)
    {
        $user = $request->user();
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile || $opportunity->ngo_id !== $ngoProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $request->validate([
            'status' => 'required|in:Draft,Published,Cancelled,Completed',
        ]);

        $opportunity->update(['status' => $request->status]);

        return response()->json($opportunity);
    }

    public function destroy(Opportunity $opportunity)
    {
        $user = request()->user();
        $ngoProfile = NgoProfile::where('user_id', $user->id)->first();

        if (!$ngoProfile || $opportunity->ngo_id !== $ngoProfile->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $opportunity->delete(); // cascade deletes engagements, etc.

        return response()->json(['message' => 'Deleted successfully']);
    }
}
