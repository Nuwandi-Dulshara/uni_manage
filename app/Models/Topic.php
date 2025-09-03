<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Topic extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['course_id','title','description'];

    public function course()     { return $this->belongsTo(Course::class); }
    public function materials()  { return $this->hasMany(Material::class); }
    public function assignments(){ return $this->hasMany(Assignment::class); }
}
