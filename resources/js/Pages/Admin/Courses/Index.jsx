// resources/js/Pages/Admin/Courses/Index.jsx
import React, { useState } from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';
import Label from '../../../Components/Label';
import Input from '../../../Components/Input';
import Select from '../../../Components/Select';
import ErrorText from '../../../Components/ErrorText';

export default function CoursesIndex({ courses = [] }) {
  const [editId, setEditId] = useState(null);

  const createForm = useForm({ code: '', name: '', description: '', status: 'active' });
  const editForm = useForm({ code: '', name: '', description: '', status: 'active' });

  const submitCreate = (e) => {
    e.preventDefault();
    createForm.post(route('admin.courses.store'), {
      onSuccess: () => {
        createForm.reset();
        router.reload({ only: ['courses'] });
      },
    });
  };

  const submitEdit = (e) => {
    e.preventDefault();
    editForm.put(route('admin.courses.update', editId), {
      onSuccess: () => {
        setEditId(null);
        router.reload({ only: ['courses'] });
      },
    });
  };

  const startEdit = (c) => {
    setEditId(c.id);
    editForm.setData({
      code: c.code ?? '',
      name: c.name ?? '',
      description: c.description ?? '',
      status: c.status ?? 'active',
    });
  };

  const destroyCourse = (id) => {
    if (confirm('Delete this course?')) {
      editForm.delete(route('admin.courses.destroy', id), {
        onSuccess: () => router.reload({ only: ['courses'] }),
      });
    }
  };

  return (
    <AppLayout>
      <Head title="Manage Courses" />

      {/* Create course */}
      <div className="card mb-6">
        <div className="text-lg font-semibold mb-3">Add Course</div>
        <form onSubmit={submitCreate} className="grid gap-4 md:grid-cols-4">
          <div>
            <Label htmlFor="code">Code</Label>
            <Input
              id="code"
              value={createForm.data.code}
              onChange={(e) => createForm.setData('code', e.target.value)}
              error={createForm.errors?.code}
              required
            />
            <ErrorText id="code-error">{createForm.errors?.code}</ErrorText>
          </div>

          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={createForm.data.name}
              onChange={(e) => createForm.setData('name', e.target.value)}
              error={createForm.errors?.name}
              required
            />
            <ErrorText id="name-error">{createForm.errors?.name}</ErrorText>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={createForm.data.description}
              onChange={(e) => createForm.setData('description', e.target.value)}
              error={createForm.errors?.description}
            />
            <ErrorText id="description-error">{createForm.errors?.description}</ErrorText>
          </div>

          <div>
            <Label htmlFor="status">Status</Label>
            <Select
              id="status"
              value={createForm.data.status}
              onChange={(e) => createForm.setData('status', e.target.value)}
              error={createForm.errors?.status}
            >
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </Select>
            <ErrorText id="status-error">{createForm.errors?.status}</ErrorText>
          </div>

          <div className="md:col-span-3 flex items-end">
            <button className="btn-primary" disabled={createForm.processing}>
              {createForm.processing ? 'Creating…' : 'Create'}
            </button>
          </div>
        </form>
      </div>

      {/* List + inline edit */}
      <div className="card">
        <div className="text-lg font-semibold mb-3">Courses</div>
        <ul className="divide-y">
          {courses.map((c) => {
            const codeId = `edit-code-${c.id}`;
            const nameId = `edit-name-${c.id}`;
            const descId = `edit-desc-${c.id}`;
            const statId = `edit-status-${c.id}`;

            return (
              <li key={c.id} className="py-3 flex flex-col gap-3">
                {editId === c.id ? (
                  <>
                    <div className="grid gap-3 md:grid-cols-5">
                      <div>
                        <Label htmlFor={codeId}>Code</Label>
                        <Input
                          id={codeId}
                          value={editForm.data.code}
                          onChange={(e) => editForm.setData('code', e.target.value)}
                          error={editForm.errors?.code}
                          required
                        />
                        <ErrorText id={`${codeId}-error`}>{editForm.errors?.code}</ErrorText>
                      </div>

                      <div>
                        <Label htmlFor={nameId}>Name</Label>
                        <Input
                          id={nameId}
                          value={editForm.data.name}
                          onChange={(e) => editForm.setData('name', e.target.value)}
                          error={editForm.errors?.name}
                          required
                        />
                        <ErrorText id={`${nameId}-error`}>{editForm.errors?.name}</ErrorText>
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor={descId}>Description</Label>
                        <Input
                          id={descId}
                          value={editForm.data.description}
                          onChange={(e) => editForm.setData('description', e.target.value)}
                          error={editForm.errors?.description}
                        />
                        <ErrorText id={`${descId}-error`}>{editForm.errors?.description}</ErrorText>
                      </div>

                      <div>
                        <Label htmlFor={statId}>Status</Label>
                        <Select
                          id={statId}
                          value={editForm.data.status}
                          onChange={(e) => editForm.setData('status', e.target.value)}
                          error={editForm.errors?.status}
                        >
                          <option value="active">active</option>
                          <option value="inactive">inactive</option>
                        </Select>
                        <ErrorText id={`${statId}-error`}>{editForm.errors?.status}</ErrorText>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="btn-primary" onClick={submitEdit} disabled={editForm.processing}>
                        Save
                      </button>
                      <button className="btn-outline" onClick={() => setEditId(null)}>
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="font-medium">
                        {c.code} — {c.name}
                      </div>
                      <div className="text-sm opacity-70">{c.status}</div>
                    </div>
                    <div className="flex gap-2">
                      <Link className="btn-outline" href={route('admin.courses.lecturers.edit', c.id)}>
                        Assign Lecturers
                      </Link>
                      <button className="btn-outline" onClick={() => startEdit(c)}>
                        Edit
                      </button>
                      <button className="btn-outline" onClick={() => destroyCourse(c.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </AppLayout>
  );
}
