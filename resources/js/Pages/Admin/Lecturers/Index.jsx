// resources/js/Pages/Admin/Lecturers/Index.jsx
import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '../../../Layouts/AppLayout';
import Label from '../../../Components/Label';
import Input from '../../../Components/Input';
import ErrorText from '../../../Components/ErrorText';

export default function LecturersIndex({ items = [] }) {
  const [editId, setEditId] = useState(null);
  const createForm = useForm({ name: '', email: '', password: '' });
  const editForm = useForm({ name: '', email: '' });

  const submitCreate = (e) => {
    e.preventDefault();
    createForm.post(route('admin.lecturers.store'), {
      onSuccess: () => {
        createForm.reset();
        router.reload({ only: ['items'] });
      },
    });
  };

  const submitEdit = (e) => {
    e.preventDefault();
    if (!editId) return;
    editForm.put(route('admin.lecturers.update', editId), {
      onSuccess: () => {
        setEditId(null);
        router.reload({ only: ['items'] });
      },
    });
  };

  const startEdit = (item) => {
    setEditId(item.id);
    editForm.setData({ name: item.name, email: item.email });
  };

  const destroyLecturer = (id) => {
    if (confirm('Delete this lecturer?')) {
      editForm.delete(route('admin.lecturers.destroy', id), {
        onSuccess: () => router.reload({ only: ['items'] }),
      });
    }
  };

  return (
    <AppLayout>
      <Head title="Manage Lecturers" />

      <div className="card mb-6">
        <div className="text-lg font-semibold mb-3">Add Lecturer</div>
        <form onSubmit={submitCreate} className="grid gap-3 md:grid-cols-3">
          <div>
            <Label htmlFor="lecturer-name">Name</Label>
            <Input
              id="lecturer-name"
              value={createForm.data.name}
              onChange={(e) => createForm.setData('name', e.target.value)}
              error={createForm.errors?.name}
              required
            />
            <ErrorText id="lecturer-name-error">{createForm.errors?.name}</ErrorText>
          </div>

          <div>
            <Label htmlFor="lecturer-email">Email</Label>
            <Input
              id="lecturer-email"
              type="email"
              value={createForm.data.email}
              onChange={(e) => createForm.setData('email', e.target.value)}
              error={createForm.errors?.email}
              required
            />
            <ErrorText id="lecturer-email-error">{createForm.errors?.email}</ErrorText>
          </div>

          <div>
            <Label htmlFor="lecturer-password">Password</Label>
            <Input
              id="lecturer-password"
              type="password"
              value={createForm.data.password}
              onChange={(e) => createForm.setData('password', e.target.value)}
              error={createForm.errors?.password}
              required
            />
            <ErrorText id="lecturer-password-error">{createForm.errors?.password}</ErrorText>
          </div>

          <div className="md:col-span-3">
            <button className="btn-primary" disabled={createForm.processing}>
              {createForm.processing ? 'Creating…' : 'Create'}
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="text-lg font-semibold mb-3">Lecturers</div>
        <ul className="divide-y">
          {items.map((item) => {
            const nameId = `edit-lect-name-${item.id}`;
            const emailId = `edit-lect-email-${item.id}`;

            return (
              <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                {editId === item.id ? (
                  <>
                    <div className="flex-1 grid gap-2 md:grid-cols-2">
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

                      <div>
                        <Label htmlFor={emailId}>Email</Label>
                        <Input
                          id={emailId}
                          type="email"
                          value={editForm.data.email}
                          onChange={(e) => editForm.setData('email', e.target.value)}
                          error={editForm.errors?.email}
                          required
                        />
                        <ErrorText id={`${emailId}-error`}>{editForm.errors?.email}</ErrorText>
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
                  <>
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm opacity-70">{item.email}</div>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-outline" onClick={() => startEdit(item)}>
                        Edit
                      </button>
                      <button className="btn-outline" onClick={() => destroyLecturer(item.id)}>
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </AppLayout>
  );
}
