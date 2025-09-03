// resources/js/Layouts/AppLayout.jsx
import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import FlashToasts from '../Components/FlashToasts';

export default function AppLayout({ children }) {
  const { url, props } = usePage(); // e.g. "/admin/courses"
  const isOn = (prefixes) => prefixes.some((p) => url === p || url.startsWith(p));
  const linkClass = (active) =>
    `px-3 py-2 rounded-md ${active ? 'bg-[#005763] text-white' : 'hover:bg-neutral-100'}`;
  const isAuthed = !!props.auth;

  return (
    <>
      <FlashToasts />

      <div className="min-h-screen bg-neutral-100 text-neutral-900">
        {/* Topbar 1 */}
        <div className="w-full bg-[#005763] text-white">
          <div className="max-w-7xl mx-auto px-4 py-3 text-center font-semibold">
            University management system
          </div>
        </div>

        {/* Topbar 2 */}
        <div className="w-full bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-semibold">EduTrack</span>
              <span className="opacity-60">|</span>
              <span className="opacity-60">Logo</span>
            </div>
            <div className="flex items-center gap-3">
              {!isAuthed ? (
                <>
                  <Link className="btn-primary" href={route('register')}>
                    Sign Up
                  </Link>
                  <Link className="btn-outline" href={route('login')}>
                    Login
                  </Link>
                </>
              ) : (
                <>
                  <Link className="btn-outline" href={route('profile')}>
                    {props.auth.name ?? 'Profile'}
                  </Link>
                  <Link className="btn-outline" href={route('home')}>
                    Home
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Shell */}
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-3">
            <div className="card">
              <div className="uppercase text-xs tracking-widest font-bold text-[#333] mb-3">
                Main Menu
              </div>
              <nav className="flex flex-col gap-1">
                <Link className={linkClass(isOn(['/dashboard']))} href={route('dashboard')}>
                  Dashboard
                </Link>
                <Link className={linkClass(isOn(['/admin']))} href={route('admin.dashboard')}>
                  Admin
                </Link>
                <Link className={linkClass(isOn(['/lecturer']))} href={route('lecturer.index')}>
                  Lecturer
                </Link>
                <Link className={linkClass(isOn(['/student']))} href={route('student.index')}>
                  Student
                </Link>
              </nav>
              <div className="mt-6">
                <Link
                  className="btn-outline w-full inline-block text-center"
                  href={route('home')}
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main id="main" className="col-span-12 md:col-span-9">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
