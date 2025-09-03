import React from 'react';

export default function Input({
  id,
  type = 'text',
  value,
  onChange,
  error,
  className = '',
  ...props
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      className={`input ${error ? 'border-danger focus:ring-danger focus:border-danger' : ''} ${className}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
  );
}
