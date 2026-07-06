<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class AuditController extends Controller
{
    /**
     * Returns the audit trail log.
     * Route: GET /admin/audit
     *
     * If you have not yet created the audit_logs table and
     * AuditLog model, this returns an empty array safely
     * rather than crashing.
     */
    public function index(): JsonResponse
    {
        if (!class_exists(\App\Models\AuditLog::class)) {
            return response()->json([]);
        }

        $logs = \App\Models\AuditLog::latest('created_at')
            ->take(200)
            ->get()
            ->map(fn($log) => [
                'id'         => $log->id,
                'created_at' => $log->created_at,
                'actor_name' => $log->admin?->name,
                'action'     => $log->action,
                'target'     => $log->targetUser?->name ?? ($log->metadata['target_ngo_name'] ?? null),
                'reason'     => $log->reason ?? null,
            ]);

        return response()->json($logs);
    }
}
