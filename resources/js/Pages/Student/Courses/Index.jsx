// resources/js/Pages/Student/Courses/Index.jsx
import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';
import Label from '../../../Components/Label';
import ErrorText from '../../../Components/ErrorText';

export default function StudentCoursesIndex({ courses = [] }) {
  const initial = courses.filter((c) => c.registered).map((c) => c.id);
  const { data, setData, put, processing, errors } = useForm({ course_ids: initial });

  const toggle = (id) => {
    const set = new Set(data.course_ids);
    set.has(id) ? set.delete(id) : set.add(id);
    setData('course_ids', Array.from(set));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    put(route('student.courses.register'));
  };

  return (
    <AppLayout>
      <Head title="Register Courses" />
      <div className="card">
        <div className="text-lg font-semibold mb-3">Register for Courses</div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="max-h-96 overflow-auto scrollbar-thin grid gap-2">
            {courses.map((c) => {
              const checked = data.course_ids.includes(c.id);
              const checkboxId = `course-${c.id}`;
              return (
                <label
                  key={c.id}
                  htmlFor={checkboxId}
                  className="flex items-center gap-3 p-3 rounded border hover:bg-neutral-50 cursor-pointer"
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    className="h-4 w-4"
                    checked={checked}
                    onChange={() => toggle(c.id)}
                  />
                  <div className="flex-1">
                    <div className="font-medium">
                      {c.code} — {c.name}
                    </div>
                    <div className="text-xs opacity-70">{checked ? 'Selected' : 'Not selected'}</div>
                  </div>
                </label>
              );
            })}
          </div>

          <ErrorText id="course_ids-error">{errors?.course_ids}</ErrorText>

          <div>
            <button className="btn-primary" disabled={processing}>
              {processing ? 'Saving…' : 'Save Selections'}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
