<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AdminLecturerController extends Controller
{
    public function index()
    {
        $items = Lecturer::with('user:id,name,email')->orderByDesc('id')->get()
            ->map(fn($l) => ['id' => $l->id, 'name' => $l->user->name, 'email' => $l->user->email]);

        return Inertia::render('Admin/Lecturers/Index', ['items' => $items]);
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
            'user_type' => 'lecturer',
        ]);

        Lecturer::create(['user_id' => $user->id]);

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.lecturers.index')->with('success', 'Lecturer created.');
    }

    public function update(Request $request, Lecturer $lecturer)
    {
        $data = $request->validate([
            'name'  => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email,' . $lecturer->user_id],
        ]);

        $lecturer->user->update([
            'name'  => $data['name'],
            'email' => $data['email'],
        ]);

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.lecturers.index')->with('success', 'Lecturer updated.');
    }

    public function destroy(Lecturer $lecturer)
    {
        $lecturer->user->delete(); // cascades with soft delete if enabled
        $lecturer->delete();

        // Redirect so Inertia fetches fresh props
        return redirect()->route('admin.lecturers.index')->with('success', 'Lecturer deleted.');
    }
}
