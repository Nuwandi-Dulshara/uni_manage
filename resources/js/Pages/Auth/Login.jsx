import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <>
      <Head title="Login" />
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white w-full max-w-md rounded-xl shadow p-6">
          <h1 className="text-xl font-semibold mb-1 text-center">Sign in</h1>
          <p className="text-center text-sm text-gray-500 mb-6">
            Use your email and password to continue
          </p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                className="w-full border rounded px-3 py-2"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                required
                autoComplete="username"
              />
              {errors.email && (
                <div className="text-red-600 text-sm mt-1">{errors.email}</div>
              )}
            </div>

            <div>
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                className="w-full border rounded px-3 py-2"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                required
                autoComplete="current-password"
              />
              {errors.password && (
                <div className="text-red-600 text-sm mt-1">{errors.password}</div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={data.remember}
                  onChange={(e) => setData('remember', e.target.checked)}
                />
                Remember me
              </label>

              {/* If you enabled password reset in Breeze, keep this link; else remove */}
              {/* <Link href={route('password.request')} className="text-sm text-blue-600 underline">
                Forgot password?
              </Link> */}
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full py-2 rounded bg-[#2E86C1] text-white font-semibold disabled:opacity-60"
            >
              {processing ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 text-sm text-center">
            Don’t have an account?{' '}
            <Link href={route('register')} className="text-blue-600 underline">
              Register
            </Link>
          </div>

          <div className="mt-3 text-center">
            <Link href={route('home')} className="text-sm text-gray-500 underline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
