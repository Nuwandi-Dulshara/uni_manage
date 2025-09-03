<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Grade extends Model
{
    use HasFactory;

    protected $fillable = ['submission_id','lecturer_id','marks','feedback','graded_at'];
    protected $casts = ['graded_at' => 'datetime'];

    public function submission(){ return $this->belongsTo(Submission::class); }
    public function lecturer()  { return $this->belongsTo(Lecturer::class); }
}
