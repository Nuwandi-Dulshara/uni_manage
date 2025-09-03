<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\MaterialController;
use App\Http\Controllers\PageController;

// Admin controllers
use App\Http\Controllers\Admin\AdminLecturerController;
use App\Http\Controllers\Admin\AdminStudentController;
use App\Http\Controllers\Admin\AdminCourseController;

// Lecturer controllers
use App\Http\Controllers\Lecturer\LecturerCourseController;

// Student controllers
use App\Http\Controllers\Student\StudentCourseController;
use App\Http\Controllers\Student\SubmissionController as StudentSubmissionController;

// ---------------------
// Public / shared pages
// ---------------------
Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/dashboard', [PageController::class, 'dashboard'])->name('dashboard');

// ---------------------
// Profile (Breeze default + our enhanced update)
// ---------------------
Route::middleware('auth')->group(function () {
    Route::get('/profile', [PageController::class, 'profile'])->name('profile');
    Route::get('/profile/edit', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ---------------------
// Test upload + Materials (example)
// ---------------------
Route::get('/test-upload', function () {
    $path = Storage::disk('materials')->put('cs101/general/2025/09', 'Hello world');
    return Storage::disk('materials')->url($path);
});

Route::middleware(['auth'])->group(function () {
    Route::post('/materials', [MaterialController::class, 'store'])->name('materials.store');
    Route::get('/materials/{material}/download', [MaterialController::class, 'download'])->name('materials.download');
    Route::delete('/materials/{material}', [MaterialController::class, 'destroy'])->name('materials.destroy');
});

// ---------------------
// Admin area (protected)
// ---------------------
Route::middleware(['auth','role:admin'])->prefix('admin')->name('admin.')->group(function() {
    // Admin landing/dashboard
    Route::get('/', [PageController::class, 'admin'])->name('index');
    Route::get('/dashboard', [PageController::class, 'admin'])->name('dashboard');

    // CRUD
    Route::resource('lecturers', AdminLecturerController::class)->except(['show']);
    Route::resource('students',  AdminStudentController::class)->except(['show']);
    Route::resource('courses',   AdminCourseController::class)->except(['show']);

    // Assign lecturers to a course
    Route::get('courses/{course}/lecturers',  [AdminCourseController::class, 'editLecturers'])->name('courses.lecturers.edit');
    Route::put('courses/{course}/lecturers',  [AdminCourseController::class, 'updateLecturers'])->name('courses.lecturers.update');
});

// ---------------------
// Lecturer area (protected)
// ---------------------
Route::middleware(['auth','role:lecturer'])->prefix('lecturer')->name('lecturer.')->group(function () {
    Route::get('/', [PageController::class, 'lecturer'])->name('index');
    Route::get('courses/{course}', [LecturerCourseController::class, 'show'])->name('courses.show');

    // Assignments/Exams
    Route::post('courses/{course}/assignments', [LecturerCourseController::class, 'storeAssignment'])->name('assignments.store');
    Route::delete('assignments/{assignment}', [LecturerCourseController::class, 'destroyAssignment'])->name('assignments.destroy');

    // Grade a submission
    Route::post('submissions/{submission}/grade', [LecturerCourseController::class, 'gradeSubmission'])->name('submissions.grade');
});

// ---------------------
// Student area (protected)
// ---------------------
Route::middleware(['auth','role:student'])->prefix('student')->name('student.')->group(function () {
    Route::get('/', [PageController::class, 'student'])->name('index');

    // Register for courses
    Route::get('courses', [StudentCourseController::class, 'index'])->name('courses.index');
    Route::put('courses/register', [StudentCourseController::class, 'register'])->name('courses.register');

    // Course detail
    Route::get('courses/{course}', [StudentCourseController::class, 'show'])->name('courses.show');

    // Submissions
    Route::post('assignments/{assignment}/submit', [StudentSubmissionController::class, 'store'])->name('submissions.store');
    Route::put('submissions/{submission}', [StudentSubmissionController::class, 'update'])->name('submissions.update');
    Route::delete('submissions/{submission}', [StudentSubmissionController::class, 'destroy'])->name('submissions.destroy');
});

// ---------------------
require __DIR__.'/auth.php';
