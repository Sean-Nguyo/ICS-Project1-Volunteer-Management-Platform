<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Opportunity extends Model
{
    protected $fillable = [
        'ngo_id',
        'title',
        'description',
        'location',
        'country',
        'schedule',
        'starts_at',
        'ends_at',
        'capacity',
        'status',
    ];

    protected $casts = [
        'schedule'  => 'array',
        'starts_at' => 'datetime',
        'ends_at'   => 'datetime',
    ];

    public function ngo()
    {
        return $this->belongsTo(NgoProfile::class, 'ngo_id');
    }

    public function skills()
    {
        return $this->belongsToMany(Skill::class);
    }

    public function engagements()
    {
        return $this->hasMany(Engagement::class);
    }

    public function isFull()
    {
        return $this->capacity && $this->engagements()
            ->whereIn('status', ['accepted', 'briefed', 'active', 'completed'])
            ->distinct('volunteer_id')
            ->count('volunteer_id') >= $this->capacity;
    }
}
