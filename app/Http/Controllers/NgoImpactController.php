<?php

namespace App\Http\Controllers;

use Throwable;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use App\Services\ImpactService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NgoImpactController extends Controller
{
    public function __construct(
        private readonly ImpactService $impactService
    ) {}

    public function index(Request $request): JsonResponse
    {
        $ngoProfile = $request->user()->ngoProfile;

        if (!$ngoProfile) {
            return response()->json([
                'total_volunteer_hours'    => 0,
                'total_volunteers'         => 0,
                'total_beneficiaries'      => 0,
                'average_volunteer_rating' => null,
                'top_skills_utilised'      => [],
                'monthly_hours'            => [],
                'recent_completed'         => [],
                '_warning'                 => 'No NGO profile found for this account.',
            ]);
        }

        // Wrap in try-catch so any unexpected exception returns
        // a structured JSON response rather than a 500 HTML page,
        // which would cause the fetch in React to fail parsing
        try {
            $summary = $this->impactService->ngoSummary($ngoProfile);
            return response()->json($summary);
        } catch (Throwable $e) {
            // Log the real error for debugging
            Log::error('ImpactController@index failed', [
                'ngo_id' => $ngoProfile->id,
                'error'  => $e->getMessage(),
                'trace'  => $e->getTraceAsString(),
            ]);

            // Return safe empty data rather than crashing the UI
            return response()->json([
                'total_volunteer_hours'    => 0,
                'total_volunteers'         => 0,
                'total_beneficiaries'      => 0,
                'average_volunteer_rating' => null,
                'top_skills_utilised'      => [],
                'monthly_hours'            => [],
                'recent_completed'         => [],
                '_error'                   => 'Could not load impact data. Check server logs for details.',
            ], 200); // return 200 so React does not throw on fetch
        }
    }
}
