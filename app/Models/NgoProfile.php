<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class NgoProfile extends Model
{
    protected $fillable = [
        'user_id',
        'org_name',
        'description',
        'sector',
        'location',
        'country',
        'website',
        'contact_email',
        'logo',
        'verified_at',
    ];

    protected $casts = [
        'verified_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function opportunities()
    {
        return $this->hasMany(Opportunity::class, 'ngo_id');
    }

    public function isVerified()
    {
        return !is_null($this->verified_at);
    }
}