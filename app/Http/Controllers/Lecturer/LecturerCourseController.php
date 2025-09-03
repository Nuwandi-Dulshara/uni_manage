<?php

namespace App\Http\Controllers\Lecturer;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Assignment;
use App\Models\Submission;
use App\Models\Grade;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LecturerCourseController extends Controller
{
    public function show(Course $course)
    {
        // Ensure this lecturer is assigned to this course
        $lect = auth()->user()->lecturer;
        abort_unless($lect && $course->lecturers()->where('lecturer_id', $lect->id)->exists(), 403);

        $materials   = \App\Models\Material::where('course_id', $course->id)->latest()->get()
                        ->map(fn($m)=>['id'=>$m->id,'title'=>$m->title,'url'=>\Storage::disk('materials')->url($m->file_path),'type'=>$m->file_type]);
        $assignments = Assignment::where('course_id', $course->id)->latest()->get()
                        ->map(fn($a)=>['id'=>$a->id,'title'=>$a->title,'type'=>$a->type,'due_at'=>$a->due_at?->toDateTimeString()]);
        $submissions = Submission::with('student.user:id,name')->whereHas('assignment', fn($q)=>$q->where('course_id',$course->id))
                        ->latest()->get()->map(function($s){
                            return [
                                'id'=>$s->id,'assignment_id'=>$s->assignment_id,
                                'student'=> $s->student?->user?->name ?? 'Unknown',
                                'file_url'=> $s->file_path ? \Storage::url($s->file_path) : null,
                                'grade'=> $s->grade?->marks, 'feedback'=>$s->grade?->feedback,
                            ];
                        });

        return Inertia::render('Lecturer/Courses/Show', [
            'course'     => $course->only('id','code','name'),
            'materials'  => $materials,
            'assignments'=> $assignments,
            'submissions'=> $submissions,
        ]);
    }

    public function storeAssignment(Request $request, Course $course)
    {
        $lect = auth()->user()->lecturer;
        abort_unless($lect && $course->lecturers()->where('lecturer_id',$lect->id)->exists(), 403);

        $data = $request->validate([
            'title'       => ['required','string','max:255'],
            'type'        => ['required','in:assignment,exam'],
            'due_at'      => ['nullable','date'],
            'description' => ['nullable','string','max:2000'],
        ]);

        Assignment::create($data + ['course_id'=>$course->id, 'lecturer_id'=>$lect->id]);
        return back()->with('success','Assignment created.');
    }

    public function destroyAssignment(Assignment $assignment)
    {
        $lect = auth()->user()->lecturer;
        abort_unless($lect && $assignment->lecturer_id === $lect->id, 403);
        $assignment->delete();
        return back()->with('success','Assignment removed.');
    }

    public function gradeSubmission(Request $request, Submission $submission)
    {
        $lect = auth()->user()->lecturer;
        abort_unless($lect, 403);

        $data = $request->validate([
            'marks'    => ['required','numeric','min:0','max:100'],
            'feedback' => ['nullable','string','max:2000'],
        ]);

        $grade = $submission->grade ?: new Grade(['submission_id'=>$submission->id,'lecturer_id'=>$lect->id]);
        $grade->marks = $data['marks'];
        $grade->feedback = $data['feedback'] ?? null;
        $grade->graded_at = now();
        $grade->save();

        return back()->with('success','Marks saved.');
    }
}
