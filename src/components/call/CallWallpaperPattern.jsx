import React from 'react';

const PREMIUM_CALL_TILE_SVG = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144">
    <g fill="none" stroke="#F5D5C3" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.065">
      <!-- Minimal Handset -->
      <path d="M22 24c0 9.5 7.5 17 17 17l2.5-2.5a1.5 1.5 0 0 1 1.5-.35l3.2 1a1.5 1.5 0 0 1 1.05 1.43V43a1.5 1.5 0 0 1-1.5 1.5C32.4 44.5 19.5 31.6 19.5 18.25a1.5 1.5 0 0 1 1.5-1.5h2.42a1.5 1.5 0 0 1 1.43 1.05l1 3.2a1.5 1.5 0 0 1-.35 1.5L22 24Z" transform="translate(4 4) scale(0.75)" />
      <!-- Minimal Video Camera -->
      <g transform="translate(86 18)">
        <rect x="0" y="2" width="14" height="11" rx="2.5" />
        <path d="M14 5.5l4.5-2.5v9L14 9.5" />
      </g>
      <!-- Minimal Home Roofline -->
      <g transform="translate(106 86)">
        <path d="M2 10L10 3l8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 18v-8Z" />
      </g>
      <!-- Minimal Audio Wave Bars -->
      <g transform="translate(22 88)">
        <line x1="2" y1="6" x2="2" y2="12" />
        <line x1="6.5" y1="3" x2="6.5" y2="15" />
        <line x1="11" y1="5" x2="11" y2="13" />
        <line x1="15.5" y1="7" x2="15.5" y2="11" />
      </g>
      <!-- Minimal Chat Bubble -->
      <g transform="translate(62 56)">
        <path d="M2 5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8l-4 3v-3a3 3 0 0 1-2-2.8V5Z" />
      </g>
      <!-- Subtle Geometric Rings -->
      <circle cx="122" cy="54" r="3" />
      <circle cx="48" cy="124" r="2.5" />
      <path d="M84 122l4-4 4 4-4 4-4-4Z" />
    </g>
  </svg>
`);

/**
 * Subtle WhatsApp/Telegram-inspired dark wallpaper pattern for call screens.
 */
export default function CallWallpaperPattern() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,${PREMIUM_CALL_TILE_SVG}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '144px 144px',
      }}
    />
  );
}
