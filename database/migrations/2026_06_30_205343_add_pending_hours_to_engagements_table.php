<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('engagements', function (Blueprint $table) {
            $table->integer('hours_pending')->nullable()->after('hours_logged');
            $table->text('hours_note')->nullable()->after('hours_pending');
            $table->enum('hours_status', ['none', 'pending', 'approved', 'rejected'])->default('none')->after('hours_note');
        });
    }

    public function down(): void
    {
        Schema::table('engagements', function (Blueprint $table) {
            $table->dropColumn(['hours_pending', 'hours_note', 'hours_status']);
        });
    }
};