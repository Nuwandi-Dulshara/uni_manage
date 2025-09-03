<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Admin;
use App\Models\Lecturer;
use App\Models\Student;
use App\Models\Course;

class PageController extends Controller
{
    public function home()
    {
        return Inertia::render('Home/Index', [
            'appName'   => config('app.name', 'EduTrack'),
            'heroImage' => asset('images/hero.jpg'),
        ]);
    }

    public function dashboard()
    {
        $counts = [
            'admins'    => Admin::count(),
            'lecturers' => Lecturer::count(),
            'students'  => Student::count(),
            'courses'   => Course::count(),
        ];

        $lists = [
            'admins'    => Admin::with('user:id,name,email')->latest()->take(5)->get()
                                ->map(fn($a)=>['id'=>$a->id,'name'=>$a->user->name,'email'=>$a->user->email]),
            'lecturers' => Lecturer::with('user:id,name,email')->latest()->take(5)->get()
                                ->map(fn($l)=>['id'=>$l->id,'name'=>$l->user->name,'email'=>$l->user->email]),
            'students'  => Student::with('user:id,name,email')->latest()->take(5)->get()
                                ->map(fn($s)=>['id'=>$s->id,'name'=>$s->user->name,'email'=>$s->user->email]),
            'courses'   => Course::select('id','code','name','status')->latest()->take(5)->get(),
        ];

        return Inertia::render('Dashboard/Index', [
            'counts'   => $counts,
            'lists'    => $lists,
        ]);
    }

    public function admin()
    {
        return Inertia::render('Admin/Index', [
            'counts' => [
                'lecturers' => Lecturer::count(),
                'students'  => Student::count(),
                'courses'   => Course::count(),
            ],
        ]);
    }

    public function lecturer()
    {
        $lect = auth()->user()?->lecturer;
        $assigned = $lect ? $lect->courses()->withCount('students')->get() : collect();
        return Inertia::render('Lecturer/Index', [
            'counts' => [
                'assigned_courses' => $assigned->count(),
                'total_students'   => $assigned->sum('students_count'),
            ],
            'courses' => $assigned->map(fn($c)=>[
                'id'=>$c->id,'code'=>$c->code,'name'=>$c->name,'students'=>$c->students_count
            ]),
        ]);
    }

    public function student()
    {
        // You can add student quick counts here if you like
        return Inertia::render('Student/Index', []);
    }

    public function profile()
    {
        return Inertia::render('Profile/Index', [
            'user' => auth()->user()->only('id','name','email','user_type'),
        ]);
    }
}
