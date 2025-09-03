// resources/js/Pages/Admin/Index.jsx
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import StatCard from '../../Components/StatCard';

export default function AdminIndex({ counts }) {
  return (
    <AppLayout>
      <Head title="Admin" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard label="Lecturers" value={counts.lecturers} icon="👩‍🏫" />
        <StatCard label="Students" value={counts.students} icon="🎓" />
        <StatCard label="Courses" value={counts.courses} icon="📚" />
      </div>

      <div className="card space-x-3">
        <Link className="btn-primary" href={route('admin.lecturers.index')}>
          Manage Lecturers
        </Link>
        <Link className="btn-primary" href={route('admin.students.index')}>
          Manage Students
        </Link>
        <Link className="btn-primary" href={route('admin.courses.index')}>
          Manage Courses
        </Link>
      </div>
    </AppLayout>
  );
}
