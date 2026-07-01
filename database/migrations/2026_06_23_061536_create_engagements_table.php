<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('engagements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('volunteer_id')->constrained('volunteer_profiles')->onDelete('cascade');
            $table->foreignId('opportunity_id')->constrained('opportunities')->onDelete('cascade');
            $table->enum('status', ['applied', 'accepted', 'briefed', 'active', 'completed', 'withdrawn', 'no_show'])->default('applied');
            $table->timestamp('applied_at')->useCurrent();
            $table->timestamp('accepted_at')->nullable();
            $table->timestamp('briefed_at')->nullable();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->integer('hours_logged')->nullable();
            $table->tinyInteger('volunteer_rating')->nullable();
            $table->tinyInteger('ngo_rating')->nullable();
            $table->text('volunteer_feedback')->nullable();
            $table->text('ngo_feedback')->nullable();
            $table->json('skills_applied')->nullable();
            $table->json('impact_data')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('engagements');
    }
};