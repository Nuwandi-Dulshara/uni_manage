import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';

export default function CourseLecturers({ course, lecturers = [], assigned = [] }) {
  const [selected, setSelected] = useState(new Set(assigned));
  const form = useForm({ lecturer_ids: Array.from(selected) });

  const toggle = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
    form.setData('lecturer_ids', Array.from(next));
  };

  const submit = (e) => {
    e.preventDefault();
    form.put(route('admin.courses.lecturers.update', course.id));
  };

  return (
    <AppLayout>
      <Head title={`Assign lecturers — ${course.code}`} />
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="text-lg font-semibold mb-4">Assign lecturers to {course.code} — {course.name}</div>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
            {lecturers.map(l => (
              <label key={l.id} className="flex items-center gap-2 border rounded px-3 py-2">
                <input type="checkbox" checked={selected.has(l.id)} onChange={()=>toggle(l.id)} />
                <span>{l.name}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-[#2E86C1] text-white rounded" disabled={form.processing}>Save</button>
            <Link href={route('admin.courses.index')} className="px-4 py-2 border rounded">Back</Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
