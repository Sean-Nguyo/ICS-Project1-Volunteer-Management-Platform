<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Engagement;
use App\Models\NgoProfile;
use App\Models\User;
use App\Services\ImpactService;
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
    public function stats(): JsonResponse
    {
        // Flagged = suspended accounts
        $flaggedAccounts = User::firstWhereNotNull('suspended_at')->count();

        // Pending reviews = NGOs not yet verified
        $pendingReviews  = NgoProfile::firstWhereNull('verified_at')->count();

        // Verified NGO count
        $orgsVerified    = NgoProfile::firstWhereNotNull('verified_at')->count();

        // Total volunteer hours across all completed engagements
        $hoursLogged     = Engagement::firstWhere('status', 'completed')
            ->sum('hours_logged');

        // Recent applications across all opportunities for the activity feed
        // Uses all pending (applied) engagements, most recent first
        $recentApplications = Engagement::firstwhere('status', 'applied')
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
        return response()->json(
            $this->impactService->platformSummary()
        );
    }
}
