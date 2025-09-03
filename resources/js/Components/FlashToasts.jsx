import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashToasts() {
  const { props } = usePage();
  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    const list = [];
    if (props.flash?.success) list.push({ id: Date.now() + '-s', type: 'success', text: props.flash.success });
    if (props.flash?.error)   list.push({ id: Date.now() + '-e', type: 'error',   text: props.flash.error });
    if (props.flash?.status)  list.push({ id: Date.now() + '-t', type: 'info',    text: props.flash.status });
    if (list.length) setMsgs(list);
  }, [props.flash]);

  useEffect(() => {
    if (!msgs.length) return;
    const t = setTimeout(() => setMsgs([]), 3000);
    return () => clearTimeout(t);
  }, [msgs]);

  if (!msgs.length) return null;

  return (
    <div className="fixed top-4 right-4 z-[1000] space-y-2">
      {msgs.map(m => (
        <div
          key={m.id}
          role="status"
          className={`rounded-lg px-4 py-3 shadow-soft text-white ${
            m.type === 'success' ? 'bg-green-600' : m.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
          }`}
        >
          {m.text}
        </div>
      ))}
    </div>
  );
}
