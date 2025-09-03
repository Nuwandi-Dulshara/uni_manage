<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentCourseController extends Controller
{
    public function index()
    {
        $student = auth()->user()->student;
        $all = Course::select('id','code','name','status')->orderBy('code')->get();
        $registeredIds = $student?->courses()->pluck('course_id') ?? collect();

        return Inertia::render('Student/Courses/Register', [
            'courses'       => $all,
            'registeredIds' => $registeredIds,
        ]);
    }

    public function register(Request $request)
    {
        $student = auth()->user()->student;
        $data = $request->validate([
            'course_ids'   => ['array'],
            'course_ids.*' => ['integer','exists:courses,id'],
        ]);
        $student->courses()->sync($data['course_ids'] ?? []);
        return back()->with('success','Registrations updated.');
    }

    public function show(\App\Models\Course $course)
    {
        $student = auth()->user()->student;
        abort_unless($student && $student->courses()->where('course_id',$course->id)->exists(), 403);

        $lecturers  = $course->lecturers()->with('user:id,name')->get()->map(fn($l)=>$l->user->name);
        $materials  = \App\Models\Material::where('course_id',$course->id)->latest()->get()
                        ->map(fn($m)=>['id'=>$m->id,'title'=>$m->title,'url'=>\Storage::disk('materials')->url($m->file_path),'type'=>$m->file_type]);
        $assignments= \App\Models\Assignment::where('course_id',$course->id)->latest()->get()
                        ->map(fn($a)=>['id'=>$a->id,'title'=>$a->title,'type'=>$a->type,'due_at'=>$a->due_at?->toDateTimeString()]);

        // Student's submissions + grades
        $subs = \App\Models\Submission::with('assignment:id,title')
                ->where('student_id', $student->id)
                ->whereIn('assignment_id', \App\Models\Assignment::where('course_id',$course->id)->pluck('id'))
                ->get()->map(fn($s)=>[
                    'id'=>$s->id,'assignment_id'=>$s->assignment_id,'assignment_title'=>$s->assignment?->title,
                    'file_url'=>$s->file_path ? \Storage::url($s->file_path) : null,
                    'grade'=>$s->grade?->marks,'feedback'=>$s->grade?->feedback,
                ]);

        return Inertia::render('Student/Courses/Show', [
            'course'     => $course->only('id','code','name'),
            'lecturers'  => $lecturers,
            'materials'  => $materials,
            'assignments'=> $assignments,
            'submissions'=> $subs,
        ]);
    }
}
