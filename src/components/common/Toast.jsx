import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-[#6D28D9] text-white text-[12.5px] font-medium px-4 py-2 rounded-[14px] shadow-[0_8px_24px_rgba(76,29,149,0.28)] flex items-center gap-2 whitespace-nowrap"
    >
      <CheckCircleIcon className="w-4 h-4 text-white shrink-0" />
      <span>{message}</span>
    </div>
  );
}
