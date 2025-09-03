import React from 'react';

export default function Select({ id, value, onChange, error, children, ...props }) {
  const invalid = Boolean(error);
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      aria-invalid={invalid}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={`w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500
        ${invalid ? 'border-red-500' : 'border-gray-300'}`}
      {...props}
    >
      {children}
    </select>
  );
}
