<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Admin;
use App\Models\Lecturer;
use App\Models\Student;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules;
use Illuminate\Support\Facades\DB;

class RegisteredUserController extends Controller
{
    /**
     * Handle an incoming registration request.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'                  => ['required', 'string', 'max:255'],
            'email'                 => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:'.User::class],
            'password'              => ['required', 'confirmed', Rules\Password::defaults()],
            'user_type'             => ['required', 'in:admin,lecturer,student'],
        ]);

        $user = DB::transaction(function () use ($validated) {
            // 1) Create User
            $user = User::create([
                'name'      => $validated['name'],
                'email'     => $validated['email'],
                'password'  => bcrypt($validated['password']),
                'user_type' => $validated['user_type'],
            ]);

            // 2) Create role-specific profile
            switch ($validated['user_type']) {
                case 'admin':
                    Admin::create(['user_id' => $user->id]);
                    break;
                case 'lecturer':
                    Lecturer::create(['user_id' => $user->id]);
                    break;
                case 'student':
                    Student::create(['user_id' => $user->id]);
                    break;
            }

            return $user;
        });

        event(new Registered($user));
        Auth::login($user);

        // Redirect to dashboard; role areas are protected by your UI logic
        return redirect()->route('dashboard');
    }
}
