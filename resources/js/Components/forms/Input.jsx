import React, { forwardRef } from 'react';

const Input = forwardRef(({ id, type = 'text', value, onChange, error, ...props }, ref) => {
  const invalid = Boolean(error);
  return (
    <input
      id={id}
      ref={ref}
      type={type}
      value={value}
      onChange={onChange}
      aria-invalid={invalid}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={`w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500
        ${invalid ? 'border-red-500' : 'border-gray-300'}`}
      {...props}
    />
  );
});

export default Input;
