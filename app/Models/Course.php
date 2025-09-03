<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Course extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['code','name','description','status','created_by'];

    public function creator()   { return $this->belongsTo(Admin::class, 'created_by'); }
    // app/Models/Course.php
    public function lecturers() { return $this->belongsToMany(\App\Models\Lecturer::class, 'course_lecturer')->withTimestamps(); }
    public function students()  { return $this->belongsToMany(\App\Models\Student::class, 'course_student')->withTimestamps(); }

    public function topics()    { return $this->hasMany(Topic::class); }
    public function materials() { return $this->hasMany(Material::class); }
    public function assignments(){ return $this->hasMany(Assignment::class); }
}
