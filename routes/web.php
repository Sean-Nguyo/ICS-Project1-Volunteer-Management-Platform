<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\OpportunityController;
use App\Http\Controllers\NgoProfileController;
use App\Http\Controllers\EngagementController;
use App\Http\Controllers\VolunteerProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NgoImpactController;
use App\Http\Controllers\NgoVerificationController;
use App\Http\Controllers\AuditController;
use App\Http\Controllers\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/csrf-token', function (Request $request) {
        $request->session()->regenerateToken();

        return response()->json([
            'token' => csrf_token(),
        ]);
    })->name('csrf.token');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/ngo/profile', [NgoProfileController::class, 'show'])->name('ngo.profile');
    Route::put('/ngo/profile', [NgoProfileController::class, 'update'])->name('ngo.profile.update');
    Route::post('/engagements', [EngagementController::class, 'store']);
    Route::get('/engagements/my', [EngagementController::class, 'myEngagements']);
    Route::get('/engagements/ngo', [EngagementController::class, 'ngoApplications']);
    Route::patch('/engagements/{engagement}/status', [EngagementController::class, 'updateStatus']);
    Route::patch('/engagements/{engagement}/withdraw', [EngagementController::class, 'withdraw']);
    Route::get('/ngo/dashboard-stats', [NgoProfileController::class, 'dashboardStats']);
    Route::get('/ngo/impact', [NgoImpactController::class, 'index'])->name('ngo.impact');
    Route::get('/volunteer/dashboard-stats', [VolunteerProfileController::class, 'dashboardStats']);
    Route::get('/volunteer/dashboard-stats', [VolunteerProfileController::class, 'dashboardStats']);
    Route::get('/volunteer/profile', [VolunteerProfileController::class, 'show']);
    Route::put('/volunteer/profile', [VolunteerProfileController::class, 'update']);
    Route::get('/volunteer/passport/{userId}', [VolunteerProfileController::class, 'passport']);
    Route::post('/engagements/{engagement}/feedback', [EngagementController::class, 'submitFeedback']);
    Route::post('/engagements/{engagement}/log-hours', [EngagementController::class, 'logHours']);
    Route::patch('/engagements/{engagement}/approve-hours', [EngagementController::class, 'approveHours']);
    Route::patch('/engagements/{engagement}/reject-hours', [EngagementController::class, 'rejectHours']);
    Route::post('/engagements/{engagement}/briefing', [EngagementController::class, 'uploadBriefing']);
    Route::get('/engagements/{engagement}/briefing/{doc}', [EngagementController::class, 'downloadBriefing']);
    Route::patch('/engagements/{engagement}/confirm-start', [EngagementController::class, 'confirmStart']);

    // NGO Opportunity routes
    Route::get('/opportunities', [OpportunityController::class, 'index'])->name('opportunities.index');
    Route::post('/opportunities', [OpportunityController::class, 'store'])->name('opportunities.store');
    Route::put('/opportunities/{opportunity}', [OpportunityController::class, 'update'])->name('opportunities.update');
    Route::delete('/opportunities/{opportunity}', [OpportunityController::class, 'destroy'])->name('opportunities.destroy');
    Route::patch('/opportunities/{opportunity}/status', [OpportunityController::class, 'updateStatus'])->name('opportunities.status');

    // Admin dashboard routes
    Route::get('/admin/dashboard',[DashboardController::class, 'index'])->name('admin.dashboard');
    Route::get('/admin/dashboard-stats',[DashboardController::class, 'stats'])->name('admin.dashboard.stats');
    Route::get('/admin/analytics',[DashboardController::class, 'analytics'])->name('admin.analytics');
    Route::get('/admin/users',[UserController::class, 'index'])->name('admin.users.index');
    Route::post('/admin/users',[UserController::class, 'store'])->name('admin.users.store');
    Route::patch('/admin/users/{user}/suspend',[UserController::class, 'suspend'])->name('admin.users.suspend');
    Route::patch('/admin/users/{user}/unsuspend',[UserController::class, 'unsuspend'])->name('admin.users.unsuspend');
    Route::delete('/admin/users/{user}',[UserController::class, 'destroy'])->name('admin.users.destroy');
    Route::get('/ngo-verification',[NgoVerificationController::class, 'index'])->name('ngo-verification.index');
    Route::patch('/ngo-verification/{ngoProfile}/verify',[NgoVerificationController::class, 'verify'])->name('ngo-verification.verify');
    Route::patch('/ngo-verification/{ngoProfile}/reject',[NgoVerificationController::class, 'reject'])->name('ngo-verification.reject');
    Route::patch('/ngo-verification/{ngoProfile}/revoke',[NgoVerificationController::class, 'revoke'])->name('ngo-verification.revoke');
    Route::get('/audit', [AuditController::class, 'index'])->name('audit.index');
});

require __DIR__.'/auth.php';
