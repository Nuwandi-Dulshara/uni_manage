<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    public function edit(Request $request)
    {
        return Inertia::render('Profile/Index', [
            'user' => [
                'id'         => $request->user()->id,
                'name'       => $request->user()->name,
                'email'      => $request->user()->email,
                'user_type'  => $request->user()->user_type,
                'avatar_url' => $request->user()->avatar_path
                    ? Storage::url($request->user()->avatar_path) : null,
            ],
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name'  => ['required','string','max:255'],
            'email' => ['required','string','email','max:255', Rule::unique('users')->ignore($user->id)],
            'avatar'=> ['nullable','image','max:2048'], // 2MB
        ]);

        $user->name  = $validated['name'];
        $user->email = $validated['email'];

        if ($request->hasFile('avatar')) {
            // delete old (optional)
            if ($user->avatar_path) {
                Storage::disk('public')->delete($user->avatar_path);
            }
            $path = $request->file('avatar')->store('avatars', 'public');
            $user->avatar_path = $path;
        }

        $user->save();

        return back()->with('success', 'Profile updated.');
    }

    public function destroy(Request $request)
    {
        // Leave Breeze default (optional)
    }
}
