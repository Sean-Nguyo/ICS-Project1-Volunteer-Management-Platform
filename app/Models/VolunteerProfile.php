<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VolunteerProfile extends Model
{
    protected $fillable = [
        'user_id',
        'bio',
        'location',
        'country',
        'profile_photo',
        'availability',
        'no_show_count',
    ];

    protected $casts = [
        'availability' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function skills()
    {
        return $this->belongsToMany(Skill::class);
    }

    public function engagements()
    {
        return $this->hasMany(Engagement::class, 'volunteer_id');
    }
}