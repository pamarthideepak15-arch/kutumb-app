import React from 'react';

export default function CallControlButton({
  icon: Icon,
  label,
  active,
  compact,
  onClick,
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        type="button"
        onClick={onClick}
        className={`${
          compact ? 'w-11 h-11' : 'w-14 h-14'
        } rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          active
            ? 'bg-[#F7F4F0] text-[#120E0C]'
            : 'bg-white/14 text-white hover:bg-white/22'
        }`}
        aria-label={label}
        title={label}
      >
        <Icon className={compact ? 'w-[19px] h-[19px]' : 'w-6 h-6'} />
      </button>
      <span
        className={`${
          compact ? 'text-[11px]' : 'text-[12px]'
        } font-medium text-white/75 leading-none`}
      >
        {label}
      </span>
    </div>
  );
}
