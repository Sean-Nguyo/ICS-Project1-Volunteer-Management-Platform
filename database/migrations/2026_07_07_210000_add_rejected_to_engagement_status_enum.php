<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $driver = DB::getDriverName();

        if (in_array($driver, ['mysql', 'mariadb'], true)) {
            DB::statement("ALTER TABLE engagements MODIFY COLUMN status ENUM('applied','accepted','rejected','briefed','active','completed','withdrawn','no_show') NOT NULL DEFAULT 'applied'");
        }
    }

    public function down(): void
    {
        $driver = DB::getDriverName();

        if (in_array($driver, ['mysql', 'mariadb'], true)) {
            // Normalize data so enum rollback can succeed.
            DB::statement("UPDATE engagements SET status = 'withdrawn' WHERE status = 'rejected'");
            DB::statement("ALTER TABLE engagements MODIFY COLUMN status ENUM('applied','accepted','briefed','active','completed','withdrawn','no_show') NOT NULL DEFAULT 'applied'");
        }
    }
};
