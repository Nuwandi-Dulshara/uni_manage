import React from 'react';

export default function StatCard({ label, value, icon }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="text-2xl">{icon}</div>
      <div>
        <div className="text-sm opacity-70">{label}</div>
        <div className="text-2xl font-semibold">{value}</div>
      </div>
    </div>
  );
}
