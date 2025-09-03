// resources/js/Pages/Lecturer/Index.jsx
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import StatCard from '../../Components/StatCard';

export default function LecturerIndex({ counts, courses = [] }) {
  return (
    <AppLayout>
      <Head title="Lecturer" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <StatCard label="Assigned Courses" value={counts.assigned_courses} icon="📚" />
        <StatCard label="Total Students" value={counts.total_students} icon="👥" />
      </div>

      <div className="card">
        <div className="font-semibold mb-3">Your courses</div>
        <ul className="divide-y">
          {courses.map((c) => (
            <li key={c.id} className="py-2 flex items-center justify-between gap-3">
              <div className="flex-1">
                {c.code} — {c.name}
                <div className="text-xs opacity-70">{c.students} students</div>
              </div>
              <Link className="btn-outline" href={route('lecturer.courses.show', c.id)}>
                Open
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppLayout>
  );
}
