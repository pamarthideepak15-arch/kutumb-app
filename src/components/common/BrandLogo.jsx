import React from 'react';
import { COLORS } from '../../constants/theme';

export default function BrandLogo({ size = 36 }) {
  return (
    <div
      className="rounded-[10px] flex items-center justify-center shadow-md shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: COLORS.brandPrimary,
      }}
    >
      <svg
        width={Math.round(size * 0.58)}
        height={Math.round(size * 0.58)}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Solid Filled White Home Silhouette */}
        <path
          d="M11.35 3.45a1.05 1.05 0 0 1 1.3 0l8 6.45a1 1 0 0 1 .37.78V19a1.8 1.8 0 0 1-1.8 1.8H14.8v-4.6a2.8 2.8 0 0 0-5.6 0v4.6H4.78A1.8 1.8 0 0 1 3 19v-8.32a1 1 0 0 1 .37-.78l7.98-6.45Z"
          fill="#FFFFFF"
        />
        <circle cx="12" cy="18.2" r="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
