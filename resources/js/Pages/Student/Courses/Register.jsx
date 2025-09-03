import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';

export default function RegisterCourses({ courses = [], registeredIds = [] }) {
  const [selected, setSelected] = useState(new Set(registeredIds));
  const form = useForm({ course_ids: Array.from(selected) });

  const toggle = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
    form.setData('course_ids', Array.from(next));
  };

  const submit = (e) => {
    e.preventDefault();
    form.put(route('student.courses.register'));
  };

  return (
    <AppLayout>
      <Head title="Register Courses" />
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="text-lg font-semibold mb-4">Choose your courses</div>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
            {courses.map(c => (
              <label key={c.id} className="flex items-center gap-2 border rounded px-3 py-2">
                <input type="checkbox" checked={selected.has(c.id)} onChange={()=>toggle(c.id)} />
                <span>{c.code} — {c.name}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-[#2E86C1] text-white rounded" disabled={form.processing}>Save</button>
            <Link className="px-4 py-2 border rounded" href={route('student.index')}>Back</Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
