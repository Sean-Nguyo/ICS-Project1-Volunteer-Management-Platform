<?php

namespace App\Http\Controllers;

use App\Models\NgoProfile;
use Illuminate\Http\Request;
use App\Models\Engagement;
use App\Models\Opportunity;

class NgoProfileController extends Controller
{
    public function show(Request $request)
    {
        $user = $request->user();
        $profile = NgoProfile::query()
            ->where('user_id', '=', $user->id, 'and')
            ->first();

        return response()->json($profile);
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'org_name'      => 'required|string|max:255',
            'description'   => 'nullable|string',
            'sector'        => 'nullable|string|max:255',
            'location'      => 'nullable|string|max:255',
            'country'       => 'nullable|string|max:255',
            'website'       => 'nullable|url|max:255',
            'contact_email' => 'nullable|email|max:255',
        ]);

        $profile = NgoProfile::query()
            ->where('user_id', '=', $user->id, 'and')
            ->first();

        if (!$profile) {
            return response()->json(['error' => 'Profile not found'], 404);
        }

        $profile->update($request->only([
            'org_name', 'description', 'sector',
            'location', 'country', 'website', 'contact_email',
        ]));

        return response()->json($profile);
    }
    public function dashboardStats(Request $request)
{
    $user = $request->user();
        $ngoProfile = NgoProfile::query()
            ->where('user_id', '=', $user->id, 'and')
            ->first();

    if (!$ngoProfile) {
        return response()->json([
            'active_opportunities' => 0,
            'pending_applications' => 0,
            'total_volunteers'     => 0,
            'hours_contributed'    => 0,
            'recent_applications'  => [],
        ]);
    }

    $opportunityIds = Opportunity::query()
        ->where('ngo_id', '=', $ngoProfile->id, 'and')
        ->pluck('id');

    $activeOpportunities = Opportunity::query()
        ->where('ngo_id', '=', $ngoProfile->id, 'and')
        ->where('status', '=', 'Published', 'and')
        ->count();

    $pendingApplications = Engagement::query()
        ->whereIn('opportunity_id', $opportunityIds, 'and', false)
        ->where('status', '=', 'applied', 'and')
        ->count();

    $totalVolunteers = Engagement::query()
        ->whereIn('opportunity_id', $opportunityIds, 'and', false)
        ->whereIn('status', ['accepted', 'briefed', 'active', 'completed'], 'and', false)
        ->distinct('volunteer_id')
        ->count('volunteer_id');

    $hoursContributed = Engagement::query()
        ->whereIn('opportunity_id', $opportunityIds, 'and', false)
        ->where('status', '=', 'completed', 'and')
        ->sum('hours_logged');

    $recentApplications = Engagement::with(['volunteer.user', 'opportunity'])
        ->whereIn('opportunity_id', $opportunityIds)
        ->where('status', 'applied')
        ->latest()
        ->take(4)
        ->get();

    return response()->json([
        'active_opportunities' => $activeOpportunities,
        'pending_applications' => $pendingApplications,
        'total_volunteers'     => $totalVolunteers,
        'hours_contributed'    => $hoursContributed,
        'recent_applications'  => $recentApplications,
    ]);
}
}
