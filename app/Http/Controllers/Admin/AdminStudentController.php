<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AdminStudentController extends Controller
{
    public function index()
    {
        $items = Student::with('user:id,name,email')->orderByDesc('id')->get()
            ->map(fn($s) => ['id' => $s->id, 'name' => $s->user->name, 'email' => $s->user->email]);

        return Inertia::render('Admin/Students/Index', ['items' => $items]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'min:6'],
        ]);

        $user = User::create([
            'name'      => $data['name'],
            'email'     => $data['email'],
            'password'  => Hash::make($data['password']),
            'user_type' => 'student',
        ]);

        Student::create(['user_id' => $user->id]);

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.students.index')->with('success', 'Student created.');
    }

    public function update(Request $request, Student $student)
    {
        $data = $request->validate([
            'name'  => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email,' . $student->user_id],
        ]);

        $student->user->update([
            'name'  => $data['name'],
            'email' => $data['email'],
        ]);

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.students.index')->with('success', 'Student updated.');
    }

    public function destroy(Student $student)
    {
        $student->user->delete();
        $student->delete();

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.students.index')->with('success', 'Student deleted.');
    }
}
