<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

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
     * Create a new administrator account.
     * Route: POST /admin/users
     */
    public function store(Request $request): JsonResponse
    {
        if (! $request->user() || ! $request->user()->isAdmin()) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => 'admin',
        ]);

        // Admin accounts are provisioned internally, so mark them verified on creation.
        $user->email_verified_at = now();
        $user->save();

        return response()->json([
            'message' => 'Administrator added.',
            'user' => $user,
        ], 201);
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
