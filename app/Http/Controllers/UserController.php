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
        $this->logAudit($request->user(), 'Suspended User', $user->name, $request->reason);

        return response()->json(['message' => 'User suspended.']);
    }

    /**
     * Unsuspend a user account.
     * Route: PATCH /admin/users/{user}/unsuspend
     */
    public function unsuspend(Request $request, User $user): JsonResponse
    {
        $user->update(['suspended_at' => null]);

        $this->logAudit($request->user(), 'Unsuspended User', $user->name);

        return response()->json(['message' => 'User unsuspended.']);
    }

    /**
     * Permanently delete a user account.
     * Route: DELETE /admin/users/{user}
     */
    public function destroy(Request $request, User $user): JsonResponse
    {
        $name = $user->name;
        $user->delete($user); // cascade deletes profile, engagements, docs

        $this->logAudit($request->user(), 'Deleted User', $name);

        return response()->json(['message' => 'User deleted.']);
    }

    private function logAudit(User $admin, string $action, string $target, ?string $reason = null): void
    {
        // Only write to audit_logs if you have created that table.
        // If you have not, this is a safe no-op until you do.
        if (class_exists(\App\Models\AuditLog::class)) {
            \App\Models\AuditLog::create([
                'actor_id'   => $admin->id,
                'actor_name' => $admin->name,
                'action'     => $action,
                'target'     => $target,
                'reason'     => $reason,
            ]);
        }
    }
}
