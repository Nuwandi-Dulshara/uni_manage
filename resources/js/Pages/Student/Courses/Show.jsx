// resources/js/Pages/Student/Courses/Show.jsx
import React from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';
import Label from "../../../Components/Label";
import FileInput from "../../../Components/FileInput";
import ErrorText from "../../../Components/ErrorText";


function AssignmentSubmit({ assignment }) {
  const { data, setData, post, processing, errors, reset } = useForm({ file: null });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('student.submissions.store', assignment.id), {
      forceFormData: true,
      onSuccess: () => {
        reset('file');
        router.reload({ only: ['assignments'] });
      },
    });
  };

  const fileId = `file-${assignment.id}`;

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <Label htmlFor={fileId}>Upload your answer</Label>
      <FileInput id={fileId} onChange={(e) => setData('file', e.target.files[0])} error={errors?.file} />
      <ErrorText id={`${fileId}-error`}>{errors?.file}</ErrorText>

      <div>
        <button className="btn-primary" disabled={processing}>
          {processing ? 'Submitting…' : assignment.submission ? 'Resubmit' : 'Submit'}
        </button>
      </div>
    </form>
  );
}

export default function StudentCourseShow({ course, materials = [], assignments = [] }) {
  return (
    <AppLayout>
      <Head title={`${course.code} — ${course.name}`} />

      <div className="grid gap-6">
        <div className="card">
          <div className="text-xl font-semibold">
            {course.code} — {course.name}
          </div>
          <div className="opacity-70 text-sm">Lecturer: {course.lecturer_name ?? '—'}</div>
        </div>

        <div className="card">
          <div className="font-semibold mb-3">Materials</div>
          {materials.length === 0 ? (
            <div className="opacity-70 text-sm">No materials uploaded yet.</div>
          ) : (
            <ul className="list-disc pl-6">
              {materials.map((m) => (
                <li key={m.id}>
                  <a className="link" href={m.url} target="_blank" rel="noreferrer">
                    {m.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <div className="font-semibold mb-3">Assignments & Exams</div>
          {assignments.length === 0 ? (
            <div className="opacity-70 text-sm">No assignments yet.</div>
          ) : (
            <ul className="space-y-4">
              {assignments.map((a) => (
                <li key={a.id} className="border rounded p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{a.title}</div>
                      <div className="text-xs opacity-70">Due: {a.due_at ?? '—'}</div>
                    </div>
                    {a.submission?.file_url && (
                      <a
                        className="btn-outline"
                        href={a.submission.file_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View my submission
                      </a>
                    )}
                  </div>

                  <div className="mt-3">
                    <AssignmentSubmit assignment={a} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <Link className="btn-outline" href={route('student.courses.index')}>
            Back to Courses
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
