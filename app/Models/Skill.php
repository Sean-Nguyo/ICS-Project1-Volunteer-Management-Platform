<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = ['name', 'category'];

    public function volunteers()
    {
        return $this->belongsToMany(VolunteerProfile::class);
    }

    public function opportunities()
    {
        return $this->belongsToMany(Opportunity::class);
    }
}