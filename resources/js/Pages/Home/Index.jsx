// resources/js/Pages/Home/Index.jsx
import React from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function HomeIndex({ appName = 'EduTrack', heroImage }) {
  return (
    <AppLayout>
      <Head title="Home" />
      <div className="card">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">University management system</h1>
            <p className="opacity-80 mb-4">
              Welcome to {appName}. Manage users, courses, materials, assignments, and grades — all in one place.
            </p>
            <button
              className="btn-primary"
              onClick={() => router.visit(route('dashboard'))}
            >
              Go to Dashboard
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden border">
            <img
              src={heroImage ?? 'https://placehold.co/800x400?text=Hero'}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
