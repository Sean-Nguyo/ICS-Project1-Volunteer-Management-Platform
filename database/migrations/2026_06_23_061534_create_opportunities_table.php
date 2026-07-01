<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('opportunities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ngo_id')->constrained('ngo_profiles')->onDelete('cascade');
            $table->string('title');
            $table->text('description');
            $table->string('location');
            $table->string('country');
            $table->json('schedule');
            $table->dateTime('starts_at');
            $table->dateTime('ends_at');
            $table->integer('capacity')->nullable();
            $table->enum('status', ['Draft', 'Published', 'Cancelled', 'Completed'])->default('Draft');
            $table->timestamps();
        });

        Schema::create('opportunity_skill', function (Blueprint $table) {
            $table->foreignId('opportunity_id')->constrained('opportunities')->onDelete('cascade');
            $table->foreignId('skill_id')->constrained('skills')->onDelete('cascade');
            $table->primary(['opportunity_id', 'skill_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('opportunity_skill');
        Schema::dropIfExists('opportunities');
    }
};