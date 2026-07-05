<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            // Who performed the action (admin)
            $table->foreignId('admin_id')->constrained('users')->onDelete('cascade');
            // Target user who was suspended/unsuspended/deleted
            $table->foreignId('target_user_id')->constrained('users')->onDelete('cascade');
            // Action type (suspend, unsuspend, delete)
            $table->enum('action', ['suspend', 'unsuspend', 'delete']);
            // Optional reason given by admin
            $table->string('reason')->nullable();
            // Any additional metadata (JSON)
            $table->json('metadata')->nullable();
            $table->timestamps();

            // Indexes for common queries
            $table->index(['target_user_id', 'action']);
            $table->index('admin_id');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
    }
};
