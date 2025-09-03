<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Assignment extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'course_id','lecturer_id','topic_id','title','description','due_date','total_marks','type','attachment_path'
    ];

    protected $casts = ['due_date' => 'datetime'];

    public function course()    { return $this->belongsTo(Course::class); }
    public function lecturer()  { return $this->belongsTo(Lecturer::class); }
    public function topicRef()  { return $this->belongsTo(Topic::class, 'topic_id'); }
    public function submissions(){ return $this->hasMany(Submission::class); }
}
