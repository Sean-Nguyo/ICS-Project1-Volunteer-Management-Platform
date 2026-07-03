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
        $profile = NgoProfile::firstwhere('user_id', $user->id)->first();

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

        $profile = NgoProfile::firstwhere('user_id', $user->id)->first();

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
    $ngoProfile = NgoProfile::firstwhere('user_id', $user->id)->first();

    if (!$ngoProfile) {
        return response()->json([
            'active_opportunities' => 0,
            'pending_applications' => 0,
            'total_volunteers'     => 0,
            'hours_contributed'    => 0,
            'recent_applications'  => [],
        ]);
    }

    $opportunityIds = Opportunity::firstwhere('ngo_id', $ngoProfile->id)->pluck('id');

    $activeOpportunities = Opportunity::firstwhere('ngo_id', $ngoProfile->id)
        ->where('status', 'Published')
        ->count();

    $pendingApplications = Engagement::firstwhereIn('opportunity_id', $opportunityIds)
        ->where('status', 'applied')
        ->count();

    $totalVolunteers = Engagement::firstwhereIn('opportunity_id', $opportunityIds)
        ->whereIn('status', ['accepted', 'briefed', 'active', 'completed'])
        ->distinct('volunteer_id')
        ->count('volunteer_id');

    $hoursContributed = Engagement::firstwhereIn('opportunity_id', $opportunityIds)
        ->where('status', 'completed')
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
