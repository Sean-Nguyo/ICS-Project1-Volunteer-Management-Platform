<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Return paginated user list.
     * Route: GET /admin/users
     */
    public function index(): JsonResponse
    {
        $users = User::latest('created_at')->paginate(50);
        return response()->json($users);
    }

    /**
     * Suspend a user account.
     * Route: PATCH /admin/users/{user}/suspend
     */
    public function suspend(Request $request, User $user): JsonResponse
    {
        $request->validate([
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $user->update(['suspended_at' => now()]);

        /* Notify the user by email
        $user->notify(new \App\Notifications\AccountSuspended(
            $request->reason
        ));*/

        // Log to audit trail
        $this->logAudit($request->user(), 'suspend', $user, $request->reason);

        return response()->json(['message' => 'User suspended.']);
    }

    /**
     * Unsuspend a user account.
     * Route: PATCH /admin/users/{user}/unsuspend
     */
    public function unsuspend(Request $request, User $user): JsonResponse
    {
        $user->update(['suspended_at' => null]);

        $this->logAudit($request->user(), 'unsuspend', $user);

        return response()->json(['message' => 'User unsuspended.']);
    }

    /**
     * Permanently delete a user account.
     * Route: DELETE /admin/users/{user}
     */
    public function destroy(Request $request, User $user): JsonResponse
    {
        $this->logAudit($request->user(), 'delete', $user);

        $user->delete(); // cascade deletes profile, engagements, docs

        return response()->json(['message' => 'User deleted.']);
    }

    private function logAudit(User $admin, string $action, User $targetUser, ?string $reason = null): void
    {
        if (class_exists(\App\Models\AuditLog::class)) {
            \App\Models\AuditLog::create([
                'admin_id'       => $admin->id,
                'target_user_id' => $targetUser->id,
                'action'         => $action,
                'reason'         => $reason,
            ]);
        }
    }
}
