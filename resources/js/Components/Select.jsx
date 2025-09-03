import React from 'react';

export default function Select({
  id,
  value,
  onChange,
  error,
  className = '',
  children,
  ...props
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className={`select ${error ? 'border-danger focus:ring-danger focus:border-danger' : ''} ${className}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    >
      {children}
    </select>
  );
}
