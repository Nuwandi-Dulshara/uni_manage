import React from 'react';
import { Link, Head } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function StudentIndex({ authRole }) {
  const isStudent = authRole === 'student';
  return (
    <AppLayout>
      <Head title="Student" />
      {!isStudent ? (
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="text-xl font-semibold mb-2">Sign in</div>
          <p className="mb-4 opacity-80">
            Only students from the Student table can enter here.
          </p>
          <Link
            className="px-4 py-2 rounded-md bg-[#2E86C1] text-white"
            href={route('login')}
          >
            Go to Login
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="text-xl font-semibold mb-2">Student dashboard</div>
          <p className="opacity-80">
            Registered courses, materials, assignments, submissions, and marks
            will appear here.
          </p>
        </div>
      )}
    </AppLayout>
  );
}
