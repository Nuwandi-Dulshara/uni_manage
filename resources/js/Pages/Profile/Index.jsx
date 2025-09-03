// resources/js/Pages/Profile/Index.jsx
import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import Label from '../../Components/Label';
import FileInput from '../../Components/FileInput';
import ErrorText from '../../Components/ErrorText';

export default function ProfileIndex({ user }) {
  const { data, setData, post, processing, errors } = useForm({
    name: user.name || '',
    email: user.email || '',
    avatar: null,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('profile.update'), { forceFormData: true });
  };

  return (
    <AppLayout>
      <Head title="Profile" />
      <div className="card">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={user.avatar_url ?? 'https://placehold.co/80x80?text=Avatar'}
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover border"
          />
          <div>
            <div className="text-xl font-semibold">{user.name}</div>
            <div className="text-sm opacity-70">{user.email}</div>
            <div className="text-sm opacity-70 capitalize">{user.user_type}</div>
          </div>
        </div>

        <form onSubmit={submit} encType="multipart/form-data" className="grid gap-4 max-w-md">
          <div>
            <Label htmlFor="name">Name</Label>
            <input
              id="name"
              className="input"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              required
            />
            <ErrorText id="name-error">{errors.name}</ErrorText>
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <input
              id="email"
              type="email"
              className="input"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              required
            />
            <ErrorText id="email-error">{errors.email}</ErrorText>
          </div>

          <div>
            <Label htmlFor="avatar">Avatar (optional)</Label>
            <FileInput
              id="avatar"
              accept="image/*"
              onChange={(e) => setData('avatar', e.target.files[0])}
              error={errors.avatar}
            />
            <ErrorText id="avatar-error">{errors.avatar}</ErrorText>
          </div>

          <div className="flex gap-3">
            <button disabled={processing} className="btn-primary">
              {processing ? 'Saving…' : 'Save changes'}
            </button>
            <Link href={route('dashboard')} className="btn-outline">
              Back
            </Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
