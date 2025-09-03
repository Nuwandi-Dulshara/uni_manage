import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';

// ✅ added form components
import FileInput from '../../../Components/forms/FileInput';
import Label from '../../../Components/forms/Label';
import ErrorText from '../../../Components/forms/ErrorText';

export default function LecturerCourseShow({ course, materials = [], assignments = [], submissions = [] }) {
  // Materials form (upload)
  const mForm = useForm({ course_id: course.id, title: '', file: null });
  const uploadMaterial = (e) => {
    e.preventDefault();
    mForm.post(route('materials.store'), {
      forceFormData: true,
      onSuccess: () => mForm.reset('title', 'file'),
    });
  };

  // Assignments form (create)
  const aForm = useForm({ title: '', type: 'assignment', due_at: '', description: '' });
  const createAssignment = (e) => {
    e.preventDefault();
    aForm.post(route('lecturer.assignments.store', course.id), { onSuccess: () => aForm.reset() });
  };

  return (
    <AppLayout>
      <Head title={`${course.code} — ${course.name}`} />

      <div className="space-y-6">
        {/* ==== Materials Card ==== */}
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-lg font-semibold mb-3">Materials</div>

          {/* ✅ Upload form (added above list) */}
          <form
            onSubmit={uploadMaterial}
            className="grid gap-3 md:grid-cols-3 mb-4"
            encType="multipart/form-data"
          >
            <div className="md:col-span-1">
              <Label htmlFor="m-title">Title</Label>
              <input
                id="m-title"
                className="border rounded px-3 py-2 w-full"
                placeholder="Material title"
                value={mForm.data.title}
                onChange={(e) => mForm.setData('title', e.target.value)}
                required
              />
              <ErrorText id="m-title-error">{mForm.errors?.title}</ErrorText>
            </div>

            <div className="md:col-span-1">
              <Label htmlFor="m-file">File</Label>
              <FileInput
                id="m-file"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.mov,.mkv,.zip,.rar"
                onChange={(e) => mForm.setData('file', e.target.files?.[0] ?? null)}
                error={mForm.errors?.file}
              />
              <ErrorText id="m-file-error">{mForm.errors?.file}</ErrorText>
            </div>

            <div className="md:col-span-1 flex items-end">
              <button
                className="px-4 py-2 bg-[#2E86C1] text-white rounded"
                disabled={mForm.processing}
              >
                {mForm.processing ? 'Uploading…' : 'Upload'}
              </button>
            </div>
          </form>

          {/* Existing list of materials */}
          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {materials.map((m) => (
              <li key={m.id} className="border rounded p-3">
                <div className="font-medium mb-1">{m.title}</div>
                <a className="text-blue-600 underline text-sm" href={m.url} target="_blank" rel="noreferrer">
                  Open
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ==== Assignments Card ==== */}
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-lg font-semibold mb-3">Create Assignment / Exam</div>
          <form onSubmit={createAssignment} className="grid gap-3 md:grid-cols-4">
            <input
              className="border rounded px-3 py-2"
              placeholder="Title"
              value={aForm.data.title}
              onChange={(e) => aForm.setData('title', e.target.value)}
            />
            <select
              className="border rounded px-3 py-2"
              value={aForm.data.type}
              onChange={(e) => aForm.setData('type', e.target.value)}
            >
              <option value="assignment">assignment</option>
              <option value="exam">exam</option>
            </select>
            <input
              className="border rounded px-3 py-2"
              type="datetime-local"
              value={aForm.data.due_at}
              onChange={(e) => aForm.setData('due_at', e.target.value)}
            />
            <input
              className="border rounded px-3 py-2 md:col-span-4"
              placeholder="Description (optional)"
              value={aForm.data.description}
              onChange={(e) => aForm.setData('description', e.target.value)}
            />
            <button className="px-4 py-2 bg-[#2E86C1] text-white rounded" disabled={aForm.processing}>
              Save
            </button>
          </form>

          <div className="mt-4">
            <div className="font-semibold mb-2">Assignments / Exams</div>
            <ul className="divide-y">
              {assignments.map((a) => (
                <li key={a.id} className="py-2 flex items-center justify-between">
                  <div>
                    <div className="font-medium">
                      {a.title} <span className="text-xs opacity-70">({a.type})</span>
                    </div>
                    <div className="text-sm opacity-70">Due: {a.due_at || '—'}</div>
                  </div>
                  {/* add delete button if needed via route('lecturer.assignments.destroy', a.id) */}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ==== Submissions Card ==== */}
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-lg font-semibold mb-3">Submissions (grade here)</div>
          <ul className="divide-y">
            {submissions.map((s) => (
              <GradeRow key={s.id} s={s} />
            ))}
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}

function GradeRow({ s }) {
  const form = useForm({ marks: s.grade ?? '', feedback: s.feedback ?? '' });
  const submit = (e) => {
    e.preventDefault();
    form.post(route('lecturer.submissions.grade', s.id));
  };
  return (
    <li className="py-2">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="font-medium">{s.student}</div>
        <a className="text-blue-600 underline text-sm" href={s.file_url ?? '#'} target="_blank" rel="noreferrer">
          Open submission
        </a>
        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            className="border rounded px-2 py-1 w-20"
            placeholder="Marks"
            value={form.data.marks}
            onChange={(e) => form.setData('marks', e.target.value)}
          />
          <input
            className="border rounded px-2 py-1"
            placeholder="Feedback"
            value={form.data.feedback}
            onChange={(e) => form.setData('feedback', e.target.value)}
          />
          <button className="px-3 py-1 bg-[#2E86C1] text-white rounded" disabled={form.processing}>
            Save
          </button>
        </form>
      </div>
    </li>
  );
}
