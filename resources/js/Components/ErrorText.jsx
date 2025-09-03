import React from 'react';

export default function ErrorText({ id, children, className = '' }) {
  if (!children) return null;
  return (
    <p id={id} className={`text-danger text-sm mt-1 ${className}`}>
      {children}
    </p>
  );
}
