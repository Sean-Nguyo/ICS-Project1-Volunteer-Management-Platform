<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Extend enum values used by audit logging for NGO verification lifecycle.
        DB::statement("ALTER TABLE audit_logs MODIFY action ENUM('suspend','unsuspend','delete','verify_ngo','reject_ngo','revoke_ngo') NOT NULL");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE audit_logs MODIFY action ENUM('suspend','unsuspend','delete') NOT NULL");
    }
};
