import React, { useEffect, useState } from 'react';

export default function Toast({ type = 'success', message, onClose, duration = 3000 }) {
  const [open, setOpen] = useState(Boolean(message));

  useEffect(() => {
    if (!message) return;
    setOpen(true);
    const t = setTimeout(() => setOpen(false), duration);
    return () => clearTimeout(t);
  }, [message, duration]);

  useEffect(() => {
    if (!open && onClose) {
      const t = setTimeout(() => onClose(), 250);
      return () => clearTimeout(t);
    }
  }, [open, onClose]);

  if (!message || !open) return null;

  const bg = type === 'error' ? 'bg-red-600' : 'bg-emerald-600';

  return (
    <div className={`pointer-events-auto ${bg} text-white shadow-lg rounded-lg px-4 py-3`}>
      <div className="font-medium">{type === 'error' ? 'Error' : 'Success'}</div>
      <div className="text-sm opacity-90">{message}</div>
    </div>
  );
}
