<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Engagement;
use App\Models\NgoProfile;
use App\Models\User;
use App\Services\ImpactService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private readonly ImpactService $impactService
    ) {}

    /**
     * Renders the admin dashboard page via Inertia.
     * Route: GET /admin/dashboard
     */
    public function index(): Response
    {
        return Inertia::render('Dashboard');
    }

    /**
     * Returns live summary statistics for the Admin Dashboard overview.
     * Route: GET /admin/dashboard-stats
     * Consumed by: AdminDashboard component in Dashboard.jsx
     */
    public function stats(Request $request): JsonResponse
    {
        // Flagged = suspended accounts
        $flaggedAccounts = User::query()
            ->whereNotNull('suspended_at', 'and')
            ->count();

        // Pending reviews = NGOs not yet verified
        $pendingReviews  = NgoProfile::query()
            ->whereNull('verified_at', 'and', false)
            ->count();

        // Verified NGO count
        $orgsVerified    = NgoProfile::query()
            ->whereNotNull('verified_at', 'and')
            ->count();

        // Account-age hours for the current admin user.
        $hoursLogged = $this->accountAgeHours($request->user());

        // Recent applications across all opportunities for the activity feed
        // Uses all pending (applied) engagements, most recent first
        $recentApplications = Engagement::query()
            ->where('status', '=', 'applied', 'and')
            ->with(['volunteer.user', 'opportunity.ngo'])
            ->latest('applied_at')
            ->take(5)
            ->get()
            ->map(fn($e) => [
                'id'         => $e->id,
                'applied_at' => $e->applied_at,
                'status'     => $e->status,
                'volunteer'  => [
                    'user' => ['name' => $e->volunteer->user->name ?? '—'],
                ],
                'opportunity' => [
                    'title' => $e->opportunity->title ?? '—',
                ],
            ]);

        return response()->json([
            'flagged_accounts'     => $flaggedAccounts,
            'pending_reviews'      => $pendingReviews,
            'organizations_verified' => $orgsVerified,
            'hours_logged'         => $hoursLogged,
            'recent_applications'  => $recentApplications,
        ]);
    }

    /**
     * Returns platform-wide analytics.
     * Route: GET /admin/analytics
     * Consumed by: AdminAnalyticsPage component in Dashboard.jsx
     */
    public function analytics(): JsonResponse
    {
        $summary = $this->impactService->platformSummary();
        $summary['total_hours'] = $this->platformOperationalHours();

        return response()->json($summary);
    }

    private function accountAgeHours(?User $user): float
    {
        if (! $user || is_null($user->created_at)) {
            return 0.0;
        }

        return round($user->created_at->diffInMinutes(now()) / 60, 1);
    }

    private function platformOperationalHours(): float
    {
        $firstRegisteredAt = User::query()
            ->whereNotNull('created_at', 'and')
            ->orderBy('created_at', 'asc')
            ->value('created_at');

        if (is_null($firstRegisteredAt)) {
            return 0.0;
        }

        $startedAt = $firstRegisteredAt instanceof Carbon
            ? $firstRegisteredAt
            : Carbon::parse((string) $firstRegisteredAt);

        return round($startedAt->diffInMinutes(now()) / 60, 1);
    }
}
