<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Submission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SubmissionController extends Controller
{
    public function store(Request $request, Assignment $assignment)
    {
        $student = auth()->user()->student;
        $request->validate([
            'file' => ['required','file','max:10240'], // 10MB
        ]);
        $path = $request->file('file')->store('submissions', 'public');

        Submission::create([
            'assignment_id' => $assignment->id,
            'student_id'    => $student->id,
            'file_path'     => "public/{$path}", // consistent Storage::url
        ]);

        return back()->with('success','Submission uploaded.');
    }

    public function update(Request $request, Submission $submission)
    {
        $student = auth()->user()->student;
        abort_unless($submission->student_id === $student->id, 403);

        $request->validate([
            'file' => ['required','file','max:10240'],
        ]);
        if ($submission->file_path) {
            Storage::delete($submission->file_path);
        }
        $path = $request->file('file')->store('submissions', 'public');
        $submission->update(['file_path' => "public/{$path}"]);

        return back()->with('success','Submission replaced.');
    }

    public function destroy(Submission $submission)
    {
        $student = auth()->user()->student;
        abort_unless($submission->student_id === $student->id, 403);

        Storage::delete($submission->file_path);
        $submission->delete();

        return back()->with('success','Submission deleted.');
    }
}
