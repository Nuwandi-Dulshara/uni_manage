<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage; // ✅ add this

class Material extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'course_id','lecturer_id','topic_id','title','topic','file_path','file_type','description'
    ];

    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    public function lecturer()
    {
        return $this->belongsTo(Lecturer::class);
    }

    public function topicRef()
    {
        return $this->belongsTo(Topic::class, 'topic_id');
    }

    // ✅ this ensures the file is deleted when the record is force-deleted
    protected static function booted()
    {
        static::deleting(function (Material $material) {
            // If using soft deletes, only delete physical file on forceDelete
            if (method_exists($material, 'isForceDeleting') && !$material->isForceDeleting()) {
                return;
            }
            Storage::disk('materials')->delete($material->file_path);
        });
    }
}
