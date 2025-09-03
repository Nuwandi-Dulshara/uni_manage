import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import Label from '../../Components/forms/Label';
import Input from '../../Components/forms/Input';
import ErrorText from '../../Components/forms/ErrorText';
import useFocusError from '../../Components/forms/useFocusError';

export default function Register() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    user_type: 'student',
  });

  const refs = useFocusError(Object.keys(errors));

  const submit = (e) => {
    e.preventDefault();
    post(route('register'), {
      onFinish: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <>
      <Head title="Register" />
      <div className="min-h-screen flex items-center justify-center bg-base-50">
        <div className="bg-white w-full max-w-lg rounded-xl shadow p-6">
          <h1 className="text-xl font-semibold mb-1 text-center">Create account</h1>
          <p className="text-center text-sm text-gray-500 mb-6">Choose your role and fill details</p>

          <form onSubmit={submit} className="grid gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                required
                ref={(el) => (refs.current['name'] = el)}
                error={errors.name}
                autoComplete="name"
              />
              <ErrorText id="name-error">{errors.name}</ErrorText>
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                required
                ref={(el) => (refs.current['email'] = el)}
                error={errors.email}
                autoComplete="email"
              />
              <ErrorText id="email-error">{errors.email}</ErrorText>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={data.password}
                  onChange={(e) => setData('password', e.target.value)}
                  required
                  ref={(el) => (refs.current['password'] = el)}
                  error={errors.password}
                  autoComplete="new-password"
                />
                <ErrorText id="password-error">{errors.password}</ErrorText>
              </div>

              <div>
                <Label htmlFor="password_confirmation">Confirm password</Label>
                <Input
                  id="password_confirmation"
                  type="password"
                  value={data.password_confirmation}
                  onChange={(e) => setData('password_confirmation', e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            <fieldset className="mt-2">
              <legend className="block text-sm font-medium mb-1">Register as</legend>
              <div className="flex gap-4">
                {['admin','lecturer','student'].map((role) => (
                  <label key={role} className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="user_type"
                      value={role}
                      checked={data.user_type === role}
                      onChange={(e) => setData('user_type', e.target.value)}
                    />
                    <span className="capitalize">{role}</span>
                  </label>
                ))}
              </div>
              <ErrorText id="user_type-error">{errors.user_type}</ErrorText>
            </fieldset>

            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 rounded bg-primary-600 text-white font-semibold disabled:opacity-60"
            >
              {processing ? 'Creating…' : 'Create account'}
            </button>

            <div className="text-sm text-center">
              Already have an account?{' '}
              <Link href={route('login')} className="text-primary-700 underline">Sign in</Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
