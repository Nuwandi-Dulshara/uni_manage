<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Lecturer extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['user_id','designation','department'];

    public function user()    { return $this->belongsTo(User::class); }
    public function courses() { return $this->belongsToMany(Course::class, 'course_lecturer')->withTimestamps(); }
    public function materials(){ return $this->hasMany(Material::class); }
    public function assignments(){ return $this->hasMany(Assignment::class); }
    public function grades()  { return $this->hasMany(Grade::class); }
}
