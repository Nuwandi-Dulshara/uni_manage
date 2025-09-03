import React from 'react';

export default function FileInput({ id, onChange, accept, error, ...props }) {
  const invalid = Boolean(error);
  return (
    <input
      id={id}
      type="file"
      onChange={onChange}
      accept={accept}
      aria-invalid={invalid}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={`block w-full text-sm file:mr-3 file:py-2 file:px-3 file:rounded file:border-0
      file:bg-primary-600 file:text-white hover:file:bg-primary-700
      ${invalid ? 'border border-red-500' : ''}`}
      {...props}
    />
  );
}
