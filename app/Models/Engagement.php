<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Engagement extends Model
{
    protected $fillable = [
    'volunteer_id',
    'opportunity_id',
    'status',
    'applied_at',
    'accepted_at',
    'briefed_at',
    'started_at',
    'completed_at',
    'hours_logged',
    'hours_pending',
    'hours_note',
    'hours_status',
    'volunteer_rating',
    'ngo_rating',
    'volunteer_feedback',
    'ngo_feedback',
    'skills_applied',
    'impact_data',
];

    protected $casts = [
        'applied_at'    => 'datetime',
        'accepted_at'   => 'datetime',
        'briefed_at'    => 'datetime',
        'started_at'    => 'datetime',
        'completed_at'  => 'datetime',
        'skills_applied' => 'array',
        'impact_data'   => 'array',
    ];

    public function volunteer()
    {
        return $this->belongsTo(VolunteerProfile::class, 'volunteer_id');
    }

    public function opportunity()
    {
        return $this->belongsTo(Opportunity::class);
    }

    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    public function isRated()
    {
        return !is_null($this->volunteer_rating) && !is_null($this->ngo_rating);
    }
    public function briefingDocs()
{
    return $this->hasMany(BriefingDoc::class);
}
}