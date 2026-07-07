<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BriefingDoc extends Model
{
    protected $fillable = ['engagement_id', 'file_path', 'original_name'];

    public function engagement()
    {
        return $this->belongsTo(Engagement::class);
    }
}