<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Lecturer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminCourseController extends Controller
{
    public function index()
    {
        $courses = Course::select('id','code','name','status')->orderBy('code')->get();
        return Inertia::render('Admin/Courses/Index', ['courses' => $courses]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'code'        => ['required','string','max:50','unique:courses,code'],
            'name'        => ['required','string','max:255'],
            'description' => ['nullable','string','max:2000'],
            'status'      => ['required','in:active,inactive'],
        ]);

        Course::create($data + ['created_by' => auth()->user()->admin?->id]);

        // redirect so Inertia fetches fresh props
        return redirect()->route('admin.courses.index')->with('success', 'Course created.');
    }

    public function update(Request $request, Course $course)
    {
        $data = $request->validate([
            'code'        => ['required','string','max:50','unique:courses,code,'.$course->id],
            'name'        => ['required','string','max:255'],
            'description' => ['nullable','string','max:2000'],
            'status'      => ['required','in:active,inactive'],
        ]);

        $course->update($data);

        // redirect so Inertia fetches fresh props
        return redirect()->route('admin.courses.index')->with('success', 'Course updated.');
    }

    public function destroy(Course $course)
    {
        $course->delete();

        // redirect so Inertia fetches fresh props
        return redirect()->route('admin.courses.index')->with('success', 'Course deleted.');
    }

    // Assign lecturers UI
    public function editLecturers(Course $course)
    {
        $lecturers = Lecturer::with('user:id,name')->get()
            ->map(fn($l) => ['id'=>$l->id,'name'=>$l->user->name]);
        $assigned = $course->lecturers()->pluck('lecturer_id');

        return Inertia::render('Admin/Courses/Lecturers', [
            'course'   => $course->only('id','code','name'),
            'lecturers'=> $lecturers,
            'assigned' => $assigned,
        ]);
    }

    public function updateLecturers(Request $request, Course $course)
    {
        $ids = $request->validate([
            'lecturer_ids' => ['array'],
            'lecturer_ids.*' => ['integer','exists:lecturers,id'],
        ])['lecturer_ids'] ?? [];

        $course->lecturers()->sync($ids);
        return back()->with('success','Lecturers updated for course.');
    }
}
