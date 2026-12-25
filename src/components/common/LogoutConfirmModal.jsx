import React, { useEffect } from 'react';
import { ModernLogoutIcon } from '../call/CallIcons';
import { COLORS } from '../../constants/theme';

export default function LogoutConfirmModal({ open, onCancel, onConfirm }) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-[#181411]/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-dialog-title"
    >
      <div className="w-full bg-white rounded-[24px] p-5 shadow-2xl border border-[#E5E5E5]">
        <div className="w-11 h-11 rounded-[12px] bg-[#8D432E]/10 flex items-center justify-center text-[#8D432E] mb-3.5">
          <ModernLogoutIcon className="w-5 h-5" />
        </div>

        <h2
          id="logout-dialog-title"
          className="text-[18px] font-semibold tracking-[-0.02em] text-[#181411]"
        >
          Sign out of Kutumb?
        </h2>
        <p className="text-[13.5px] text-[#665C54] mt-1 leading-relaxed">
          You will need your mobile number and verification code to sign back in.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="h-[46px] rounded-[16px] border border-[#D4D4D4] bg-white text-[14.5px] font-medium text-[#181411] hover:bg-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D432E]"
          >
            Stay signed in
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[46px] rounded-[16px] text-[14.5px] font-medium text-white transition-opacity hover:opacity-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8D432E]"
            style={{ backgroundColor: COLORS.brandPrimary }}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
