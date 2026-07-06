<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\NgoProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NgoVerificationController extends Controller
{
    /**
     * Returns pending and verified NGO lists.
     * Route: GET /admin/ngo-verification
     */
    public function index(): JsonResponse
    {
        return response()->json([
            'pending'  => NgoProfile::whereNull('verified_at')
                ->with('user')
                ->latest()
                ->get()
                ->map(fn($ngo) => [
                    'id'           => $ngo->id,
                    'org_name'     => $ngo->org_name,
                    'description'  => $ngo->description,
                    'sector'       => $ngo->sector,
                    'website'      => $ngo->website,
                    'contact_email'=> $ngo->contact_email,
                    'location'     => $ngo->location ?? null,
                    'country'      => $ngo->user->country ?? null,
                    'verified_at'  => $ngo->verified_at,
                ]),

            'verified' => NgoProfile::whereNotNull('verified_at')
                ->with('user')
                ->latest('verified_at')
                ->get()
                ->map(fn($ngo) => [
                    'id'           => $ngo->id,
                    'org_name'     => $ngo->org_name,
                    'description'  => $ngo->description,
                    'sector'       => $ngo->sector,
                    'website'      => $ngo->website,
                    'contact_email'=> $ngo->contact_email,
                    'location'     => $ngo->location ?? null,
                    'country'      => $ngo->user->country ?? null,
                    'verified_at'  => $ngo->verified_at,
                ]),
        ]);
    }

    /**
     * Verify an NGO profile.
     * Route: PATCH /admin/ngo-verification/{ngoProfile}/verify
     */
    public function verify(Request $request, NgoProfile $ngoProfile): JsonResponse
    {
        $ngoProfile->update(['verified_at' => now()]);

        /*$ngoProfile->user->notify(
            new \App\Notifications\NgoVerified()
        );*/

        $this->logAudit($request->user(), 'verify_ngo', $ngoProfile, null);

        return response()->json(['message' => 'NGO verified successfully.']);
    }

    /**
     * Reject an NGO verification request.
     * Route: PATCH /admin/ngo-verification/{ngoProfile}/reject
     */
    public function reject(Request $request, NgoProfile $ngoProfile): JsonResponse
    {
        $request->validate([
            'reason' => ['required', 'string', 'max:500'],
        ]);

        /* Keep verified_at as null — the NGO remains unverified
        $ngoProfile->user->notify(
            new \App\Notifications\NgoRejected($request->reason)
        );*/

        $this->logAudit(
            $request->user(),
            'reject_ngo',
            $ngoProfile,
            $request->reason
        );

        return response()->json(['message' => 'NGO verification rejected.']);
    }

    /**
     * Revoke a previously granted verification.
     * Route: PATCH /admin/ngo-verification/{ngoProfile}/revoke
     */
    public function revoke(Request $request, NgoProfile $ngoProfile): JsonResponse
    {
        $ngoProfile->update(['verified_at' => null]);

        $this->logAudit($request->user(), 'revoke_ngo', $ngoProfile, null);

        return response()->json(['message' => 'Verification revoked.']);
    }

    private function logAudit(User $admin, string $action, NgoProfile $targetNgo, ?string $reason = null): void
    {
        if (class_exists(\App\Models\AuditLog::class)) {
            \App\Models\AuditLog::create([
                'admin_id'       => $admin->id,
                'target_user_id' => $targetNgo->user_id,
                'action'         => $action,
                'reason'         => $reason,
                'metadata'       => [
                    'target_ngo_id'   => $targetNgo->id,
                    'target_ngo_name' => $targetNgo->org_name,
                ],
            ]);
        }
    }
}
