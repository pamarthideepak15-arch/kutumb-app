import React from 'react';
import { STUDENT_PROFILE } from '../../data/mockData';
import CallWallpaperPattern from '../call/CallWallpaperPattern';
import {
  ModernPhoneIcon,
  ModernVideoIcon,
  ModernEndCallIcon,
} from '../call/CallIcons';

export default function IncomingCallScreen({ callType, onAccept, onDecline }) {
  const isVideo = callType === 'video';

  return (
    <div
      className="relative flex-1 flex flex-col justify-between px-6 pt-20 pb-14 text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #14532D 0%, #0F291A 52%, #09140E 100%)',
      }}
    >
      <CallWallpaperPattern />
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/12 text-[12px] font-medium text-white/85">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
          <span>
            Incoming {isVideo ? 'video' : 'voice'} call · {STUDENT_PROFILE.kioskName}
          </span>
        </span>
        <h1 className="text-[30px] font-semibold tracking-[-0.02em] mt-4">
          {STUDENT_PROFILE.name}
        </h1>
        <p className="text-[13.5px] text-white/65 mt-1">
          {STUDENT_PROFILE.room} · {STUDENT_PROFILE.hostel}
        </p>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <span className="absolute w-40 h-40 rounded-full bg-[#22C55E]/20 animate-ping" />
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-[#332720] to-[#1F1713] border border-white/15 flex items-center justify-center text-[32px] font-semibold text-[#F7F4F0] shadow-2xl">
            {STUDENT_PROFILE.initials}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-around px-4">
        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={onDecline}
            className="w-[68px] h-[68px] rounded-full bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center text-white transition-transform active:scale-95 cursor-pointer shadow-xl"
            aria-label="Decline call"
          >
            <ModernEndCallIcon className="w-7 h-7" />
          </button>
          <span className="text-[13px] font-medium text-white/85">Decline</span>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={onAccept}
            className="w-[68px] h-[68px] rounded-full bg-[#22C55E] hover:bg-[#16A34A] flex items-center justify-center text-white transition-transform active:scale-95 cursor-pointer shadow-xl"
            aria-label="Accept call"
          >
            {isVideo ? (
              <ModernVideoIcon className="w-7 h-7" />
            ) : (
              <ModernPhoneIcon className="w-7 h-7" />
            )}
          </button>
          <span className="text-[13px] font-medium text-white/85">Accept</span>
        </div>
      </div>
    </div>
  );
}
