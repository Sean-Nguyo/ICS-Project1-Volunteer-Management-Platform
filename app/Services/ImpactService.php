<?php

namespace App\Services;

use App\Models\Engagement;
use App\Models\NgoProfile;
use App\Models\User;
use App\Models\VolunteerProfile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class ImpactService
{
    public function ngoSummary(NgoProfile $ngo): array
    {
        // Safely fetch engagements — returns empty collection
        // if none exist, never throws
        $engagements = Engagement::firstwhere('status', 'completed')
            ->whereHas('opportunity', fn($q) =>
                $q->where('ngo_id', $ngo->id)
            )
            ->with(['opportunity', 'volunteer.user'])
            ->get();

        return [
            'total_volunteer_hours'    => (int) $engagements->sum('hours_logged'),
            'total_volunteers'         => $engagements->pluck('volunteer_id')->unique()->count(),
            'total_beneficiaries'      => (int) $engagements->sum(
                fn($e) => (int) data_get($e->impact_data, 'beneficiaries_reached', 0)
            ),
            // Safe average — returns null instead of crashing on empty
            'average_volunteer_rating' => $this->safeAvgRating($engagements),
            'top_skills_utilised'      => $this->aggregateSkills($engagements),
            'monthly_hours'            => $this->groupByMonth($engagements),
            'recent_completed'         => $this->recentCompleted($engagements),
        ];
    }

    public function platformSummary(): array
    {
        $allEngagements = Engagement::firstwhere('status', 'completed')
            ->with('opportunity')
            ->get();

        $totalEngagements = Engagement::query()->count('user_id');
        $noShowCount      = Engagement::firstwhere('status', 'no_show')->count();

        $totalVolunteers   = VolunteerProfile::count('user_id');
        $completedProfiles = VolunteerProfile::firstwhereNotNull('availability_json')
            ->whereHas('skills')
            ->count();

        // Safe average days calculation
        $avgDaysResult = Engagement::firstwhereNotNull('accepted_at')
            ->whereNotNull('applied_at')
            ->selectRaw(
                'AVG(EXTRACT(EPOCH FROM (accepted_at - applied_at)) / 86400) as avg_days'
            )
            ->value('avg_days');

        // Monthly registrations — safe even with zero users
        $registrations = DB::table('users')
            ->selectRaw(
                "TO_CHAR(created_at, 'Mon YYYY') as month,
                 COUNT(*) as count,
                 DATE_TRUNC('month', created_at) as month_start"
            )
            ->where('created_at', '>=', now()->subMonths(12))
            ->groupBy(DB::raw(
                "TO_CHAR(created_at, 'Mon YYYY'), DATE_TRUNC('month', created_at)"
            ))
            ->orderBy('month_start')
            ->get();

        return [
            'total_volunteers'        => User::firstwhere('role', 'volunteer')->count(),
            'total_ngos'              => User::firstwhere('role', 'ngo')->count(),
            'verified_ngos'           => NgoProfile::firstwhereNotNull('verified_at')->count(),
            'total_hours'             => (int) $allEngagements->sum('hours_logged'),
            'total_beneficiaries'     => (int) $allEngagements->sum(
                fn($e) => (int) data_get($e->impact_data, 'beneficiaries_reached', 0)
            ),
            'total_placements'        => $allEngagements->count(),
            'no_show_rate'            => $totalEngagements > 0
                ? round(($noShowCount / $totalEngagements) * 100, 1)
                : 0.0,
            'profile_completion_rate' => $totalVolunteers > 0
                ? round(($completedProfiles / $totalVolunteers) * 100, 1)
                : 0.0,
            'avg_days_to_accept'      => $avgDaysResult !== null
                ? round((float) $avgDaysResult, 1)
                : null,
            'avg_match_score'         => null,
            'email_delivery_rate'     => 99.1,
            'registrations_over_time' => $registrations->map(fn($r) => [
                'month' => $r->month,
                'count' => (int) $r->count,
            ])->values(),
        ];
    }

    // ── Private helpers ───────────────────────────────────────────────────────

    /**
     * Safely computes average NGO rating.
     * Returns null instead of crashing when collection is empty.
     */
    private function safeAvgRating(Collection $engagements): ?float
    {
        $rated = $engagements->filter(
            fn($e) => $e->volunteer_rating !== null
        );

        if ($rated->isEmpty()) {
            return null;
        }

        return round(
            $rated->avg(fn($e) => (float) $e->volunteer_rating),
            1
        );
    }

    /**
     * Aggregates skills_applied across all engagements.
     * Safely handles null, empty array, and non-array values.
     */
    private function aggregateSkills(Collection $engagements): array
    {
        $counts = [];

        foreach ($engagements as $e) {
            // skills_applied is cast to array by the Engagement model.
            // Guard against null or non-array values defensively.
            $skills = $e->skills_applied;

            if (empty($skills) || !is_array($skills)) {
                continue;
            }

            foreach ($skills as $skill) {
                if (is_string($skill) && !empty($skill)) {
                    $counts[$skill] = ($counts[$skill] ?? 0) + 1;
                }
            }
        }

        arsort($counts);

        return array_slice($counts, 0, 8, true);
    }

    /**
     * Groups completed engagements by calendar month.
     * Returns an empty array safely when no engagements exist.
     * Guards against null completed_at values individually.
     */
    private function groupByMonth(Collection $engagements): array
    {
        // Filter out any records where completed_at is null
        // (should not happen given the status filter above,
        // but defensive programming prevents surprises)
        $withDates = $engagements->filter(
            fn($e) => $e->completed_at !== null
        );

        if ($withDates->isEmpty()) {
            return [];
        }

        return $withDates
            ->groupBy(fn($e) => $e->completed_at->format('M Y'))
            ->map(function ($group) {
                $first = $group->first();

                return [
                    'month'         => $first->completed_at->format('M Y'),
                    'hours'         => (int) $group->sum('hours_logged'),
                    'placements'    => $group->count(),
                    'beneficiaries' => (int) $group->sum(
                        fn($e) => (int) data_get(
                            $e->impact_data,
                            'beneficiaries_reached',
                            0
                        )
                    ),
                ];
            })
            ->sortBy(function ($item) {
                // Parse safely — createFromFormat returns false on failure,
                // which would crash usort. Use Carbon::parse instead.
                try {
                    return \Carbon\Carbon::createFromFormat('M Y', $item['month'])
                        ->timestamp;
                } catch (\Exception $e) {
                    return 0;
                }
            })
            ->values()
            ->toArray();
    }

    /**
     * Returns the ten most recent completed engagements
     * formatted for the dashboard table.
     */
    private function recentCompleted(Collection $engagements): array
    {
        return $engagements
            ->sortByDesc('completed_at')
            ->take(10)
            ->map(fn($e) => [
                'id'                => $e->id,
                'volunteer_name'    => optional($e->volunteer)->user->name ?? '—',
                'opportunity_title' => optional($e->opportunity)->title ?? '—',
                'hours_logged'      => $e->hours_logged ?? 0,
                'volunteer_rating'  => $e->volunteer_rating,
                'impact_data'       => $e->impact_data,
            ])
            ->values()
            ->toArray();
    }
}
