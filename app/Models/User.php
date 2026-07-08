<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\AuditLog;
use Illuminate\Contracts\Auth\MustVerifyEmail;


class User extends Authenticatable implements MustVerifyEmail
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'suspended_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'suspended_at' => 'datetime',
        ];
    }

    public function volunteerProfile()
    {
        return $this->hasOne(VolunteerProfile::class);
    }

    public function ngoProfile()
    {
        return $this->hasOne(NgoProfile::class);
    }

    public function isVolunteer() { return $this->role === 'volunteer'; }
    public function isNgo() { return $this->role === 'ngo'; }
    public function isAdmin() { return $this->role === 'admin'; }

    // app/Models/User.php

    public function auditLogsAsTarget(): HasMany
    {
        return $this->hasMany(AuditLog::class, 'target_user_id');
    }

    public function auditLogsAsAdmin(): HasMany
    {
        return $this->hasMany(AuditLog::class, 'admin_id');
}



    }
