import React from 'react';

export const HEADER_GRADIENT_STYLE = {
  backgroundColor: '#FAF2E8',
};

export default function StatusBar({ isDarkOverlay, patterned }) {
  return (
    <div
      className={`hidden sm:flex items-center justify-between px-6 pt-3 pb-2 text-[12px] font-semibold shrink-0 z-30 ${
        isDarkOverlay
          ? 'text-white/90 absolute top-0 left-0 right-0'
          : 'text-[#181411]'
      }`}
      style={!isDarkOverlay && patterned ? HEADER_GRADIENT_STYLE : undefined}
    >
      <span>4:14</span>
      <div className="flex items-center gap-1.5 text-[11px]">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>
  );
}
