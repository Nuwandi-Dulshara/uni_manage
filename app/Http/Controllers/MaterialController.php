<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Material;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Carbon\Carbon;

class MaterialController extends Controller
{
    /**
     * Upload & save a material file
     */
    public function store(Request $request)
    {
        // Inline validation (20 MB max, allowed types below)
        $request->validate([
            'course_id' => ['required', 'exists:courses,id'],
            'title'     => ['required', 'string', 'max:255'],
            'file'      => [
                'required',
                'file',
                'max:20480', // KB -> 20 MB
                'mimetypes:application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,video/mp4,video/quicktime,application/zip,application/x-rar-compressed',
            ],
            // Optional fields if you pass them:
            'topic_id'    => ['nullable', 'exists:topics,id'],
            'description' => ['nullable', 'string', 'max:2000'],
        ]);

        $user = auth()->user();

        // Resolve lecturer id (null if admin uploads are allowed)
        $lecturerId = $user->lecturer?->id;

        $course = Course::findOrFail($request->course_id);

        $topicFolder = $request->filled('topic_id') ? (string) $request->topic_id : 'general';
        $date = Carbon::now();
        $courseSlug = Str::slug($course->code); // e.g., CS101 -> cs101

        $disk = Storage::disk('materials');
        $subdir = "{$courseSlug}/{$topicFolder}/" . $date->format('Y/m');

        // Ensure directory exists (store() would also create it, but this is explicit)
        $disk->makeDirectory($subdir);

        // Store the file with a hashed name (prevents collisions)
        $path = $request->file('file')->store($subdir, ['disk' => 'materials']);

        // Build public URL (served by /storage symlink)
        $url = $disk->url($path);

        // Persist DB record
        $material = Material::create([
            'course_id'   => $course->id,
            'lecturer_id' => $lecturerId, // or null if admin uploads are allowed
            'topic_id'    => $request->topic_id,
            'title'       => $request->title,
            'topic'       => null, // optional free-text tag if you want to use it
            'file_path'   => $path, // relative to materials disk root
            'file_type'   => $request->file('file')->getClientOriginalExtension(),
            'description' => $request->description,
        ]);

        return back()->with('success', 'Material uploaded.')->with('url', $url);
    }

    /**
     * Force a download of the material file
     */
    public function download(Material $material)
    {
        $this->authorize('view', $material); // add policies if needed
        return Storage::disk('materials')->download($material->file_path);
    }

    /**
     * Delete the material record (and its file)
     */
    public function destroy(Material $material)
    {
        $this->authorize('delete', $material);

        // Delete file first (ignore errors if missing)
        Storage::disk('materials')->delete($material->file_path);

        $material->delete();

        return back()->with('success', 'Material removed.');
    }
}
