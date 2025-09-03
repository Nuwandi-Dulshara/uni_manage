// resources/js/Pages/Dashboard/Index.jsx
import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import StatCard from '../../Components/StatCard';

export default function DashboardIndex({ counts, lists }) {
  return (
    <AppLayout>
      <Head title="Dashboard" />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Admins" value={counts.admins} icon="🛡️" />
        <StatCard label="Lecturers" value={counts.lecturers} icon="👩‍🏫" />
        <StatCard label="Students" value={counts.students} icon="🎓" />
        <StatCard label="Courses" value={counts.courses} icon="📚" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="font-semibold mb-3">Latest Admins</div>
          <ul className="text-sm">
            {lists.admins.map((a) => (
              <li key={a.id} className="py-1">
                {a.name} <span className="opacity-70">— {a.email}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div className="font-semibold mb-3">Latest Lecturers</div>
          <ul className="text-sm">
            {lists.lecturers.map((l) => (
              <li key={l.id} className="py-1">
                {l.name} <span className="opacity-70">— {l.email}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div className="font-semibold mb-3">Latest Students</div>
          <ul className="text-sm">
            {lists.students.map((s) => (
              <li key={s.id} className="py-1">
                {s.name} <span className="opacity-70">— {s.email}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div className="font-semibold mb-3">Latest Courses</div>
          <ul className="text-sm">
            {lists.courses.map((c) => (
              <li key={c.id} className="py-1">
                {c.code} — {c.name} <span className="opacity-70">({c.status})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}
