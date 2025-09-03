import React from 'react';

export default function FileInput({ id, error, className = '', ...props }) {
  return (
    <input
      id={id}
      type="file"
      className={`input file:mr-3 file:py-2 file:px-3 file:border-0 file:rounded-md file:bg-neutral-100 hover:file:bg-neutral-200 ${error ? 'border-danger focus:ring-danger focus:border-danger' : ''} ${className}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
  );
}
