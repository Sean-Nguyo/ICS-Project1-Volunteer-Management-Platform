<?php

namespace App\Http\Controllers;

use App\Models\Engagement;
use App\Models\VolunteerProfile;
use Illuminate\Http\Request;

class VolunteerProfileController extends Controller
{
    public function dashboardStats(Request $request)
    {
        $user = $request->user();
        $profile = VolunteerProfile::firstwhere('user_id', $user->id)->first();

        if (!$profile) {
            return response()->json([
                'hours_logged'     => 0,
                'engagements'      => 0,
                'ngos_served'      => 0,
                'avg_rating'       => null,
                'recent_engagements' => [],
            ]);
        }

        $engagements = Engagement::with('opportunity.ngo')
            ->where('volunteer_id', $profile->id)
            ->latest()
            ->get();

        $hoursLogged = $engagements->sum('hours_logged');

        $engagementsCount = $engagements->count();

        $ngosServed = $engagements
            ->whereIn('status', ['active', 'completed'])
            ->pluck('opportunity.ngo.id')
            ->filter()
            ->unique()
            ->count();

        $ratings = $engagements
            ->whereNotNull('ngo_rating')
            ->pluck('ngo_rating');

        $avgRating = $ratings->count() > 0
            ? round($ratings->avg(), 1)
            : null;

        $recentEngagements = $engagements->take(4)->values();

        return response()->json([
            'hours_logged'       => $hoursLogged,
            'engagements'        => $engagementsCount,
            'ngos_served'        => $ngosServed,
            'avg_rating'         => $avgRating,
            'recent_engagements' => $recentEngagements,
        ]);
    }

    public function show(Request $request)
    {
        $user = $request->user();
        $profile = VolunteerProfile::with(['skills', 'engagements.opportunity.ngo'])
            ->where('user_id', $user->id)
            ->first();

        return response()->json($profile);
    }

    public function update(Request $request)
{
    $user = $request->user();
    $profile = VolunteerProfile::firstwhere('user_id', $user->id)->first();

    $request->validate([
        'bio'          => 'nullable|string',
        'location'     => 'nullable|string|max:255',
        'country'      => 'nullable|string|max:255',
        'availability' => 'nullable|array',
        'skills'       => 'nullable|array',
    ]);

    if (!$profile) {
        return response()->json(['error' => 'Profile not found'], 404);
    }

    $profile->update($request->only(['bio', 'location', 'country', 'availability']));

    if ($request->has('skills')) {
        $skillIds = \App\Models\Skill::firstwhereIn('name', $request->skills)->pluck('id');
        $profile->skills()->sync($skillIds);
    }

    return response()->json($profile->load('skills'));
}

    public function passport(Request $request, $userId)
{
    $profile = VolunteerProfile::with([
        'user',
        'engagements.opportunity.ngo'
    ])
    ->where('user_id', $userId)
    ->first();

    if (!$profile) {
        return response()->json(['error' => 'Not found'], 404);
    }

    $engagements = $profile->engagements;

    $hoursLogged = $engagements->sum('hours_logged');
    $placements  = $engagements->where('status', 'completed')->count();
    $ratings     = $engagements->whereNotNull('ngo_rating')->pluck('ngo_rating');
    $avgRating   = $ratings->count() > 0 ? round($ratings->avg(), 1) : null;
    $noShowCount = $profile->no_show_count;
    $reliability = $placements > 0
        ? round((($placements - $noShowCount) / $placements) * 100)
        : null;

    $ngosServed = $engagements
        ->whereIn('status', ['active', 'completed'])
        ->pluck('opportunity.ngo.org_name')
        ->filter()
        ->unique()
        ->values();

    return response()->json([
        'name'         => $profile->user->name ?? '',
        'bio'          => $profile->bio,
        'location'     => $profile->location,
        'country'      => $profile->country,
        'hours_logged' => $hoursLogged,
        'placements'   => $placements,
        'avg_rating'   => $avgRating,
        'reliability'  => $reliability,
        'ngos_served'  => $ngosServed,
        'engagements'  => $engagements,
    ]);
}
}
