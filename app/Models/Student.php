<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['user_id','index_no','batch'];

    public function user()     { return $this->belongsTo(User::class); }
    public function courses()  { return $this->belongsToMany(Course::class, 'course_student')->withTimestamps(); }
    public function submissions(){ return $this->hasMany(Submission::class); }
}
