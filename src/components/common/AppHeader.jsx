import React from 'react';
import { ModernLogoutIcon } from '../call/CallIcons';
import BrandLogo from './BrandLogo';
import { HEADER_GRADIENT_STYLE } from './StatusBar';

/**
 * Shared top header with Kutumb brand mark and minimal sign-out icon button.
 */
export default function AppHeader({ onLogout }) {
  return (
    <header
      className="relative px-5 pt-[max(20px,env(safe-area-inset-top))] sm:pt-3 pb-3.5 rounded-b-[20px] border-b border-[#BAE6FD] shrink-0 overflow-hidden"
      style={HEADER_GRADIENT_STYLE}
    >
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo size={32} />
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-[#110D0B] leading-none">
            Kutumb
          </span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-9 h-9 rounded-[10px] border border-[#E5E5E5] bg-white/70 flex items-center justify-center text-[#8C8C8C] hover:bg-white hover:text-[#525252] active:scale-95 transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          aria-label="Sign out"
        >
          <ModernLogoutIcon className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
}
