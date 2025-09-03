import React from 'react';

export default function ErrorText({ id, children }) {
  if (!children) return null;
  return <div id={id} className="text-red-600 text-sm mt-1">{children}</div>;
}
