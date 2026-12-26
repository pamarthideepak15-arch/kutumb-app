import React from 'react';
import { STUDENT_PROFILE } from '../../data/mockData';
import { formatTimer } from '../../utils/formatters';
import CallControlButton from '../call/CallControlButton';
import CallWallpaperPattern from '../call/CallWallpaperPattern';
import {
  ModernVideoIcon,
  ModernMicIcon,
  ModernMicOffIcon,
  ModernSpeakerIcon,
  ModernSpeakerOffIcon,
  ModernEndCallIcon,
  ModernMinimizeIcon,
} from '../call/CallIcons';

export default function AudioCallScreen({
  callState,
  callSeconds,
  isMuted,
  isSpeaker,
  onToggleMute,
  onToggleSpeaker,
  onSwitchToVideo,
  onMinimize,
  onEndCall,
  isNativePip = false,
}) {
  return (
    <div
      className="relative flex-1 flex flex-col justify-between px-5 pt-12 pb-8 text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #0F4233 0%, #0B2E24 50%, #061712 100%)',
      }}
    >
      <CallWallpaperPattern />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <button
          type="button"
          onClick={onMinimize}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/10 flex items-center justify-center text-white cursor-pointer transition-colors"
          aria-label="Minimize call"
        >
          <ModernMinimizeIcon className="w-4 h-4" />
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[11.5px] font-medium text-white/85">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              callState === 'calling'
                ? 'bg-[#F59E0B] animate-pulse'
                : 'bg-[#22C55E]'
            }`}
          />
          <span>
            {callState === 'calling' ? 'Dialing kiosk…' : 'Voice Call'}
          </span>
        </span>

        <div className="w-10" />
      </div>

      {/* Center Student Presence */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto">
        <div className="relative flex items-center justify-center mb-6">
          {callState === 'calling' && (
            <>
              <span className="absolute w-40 h-40 rounded-full bg-[#B35D3E]/20 animate-ping" />
              <span className="absolute w-36 h-36 rounded-full border border-[#B35D3E]/35 animate-pulse" />
            </>
          )}
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-[#3A2820] to-[#241914] border border-white/15 shadow-2xl flex items-center justify-center text-[32px] font-semibold text-[#F7F4F0]">
            {STUDENT_PROFILE.initials}
          </div>
        </div>

        <span className="text-[12.5px] font-medium text-white/55 tracking-[0.02em]">
          {STUDENT_PROFILE.grade}
        </span>
        <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-white leading-tight mt-1">
          {STUDENT_PROFILE.name}
        </h1>

        <div
          className="mt-4 px-3.5 py-1 rounded-full bg-white/8 border border-white/10 text-[14px] font-medium text-white/90"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {callState === 'calling' ? 'Calling…' : formatTimer(callSeconds)}
        </div>
      </div>

      {/* Bottom Thumb-Reach Zone: Exact Same Height & Dock Alignment as VideoCallScreen */}
      {!isNativePip && (
        <div className="relative z-10 flex flex-col items-center gap-3">
          {callState === 'connected' ? (
            <button
              type="button"
              onClick={onSwitchToVideo}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/14 hover:bg-white/22 backdrop-blur-md border border-white/15 text-[13px] font-medium text-white cursor-pointer transition-all active:scale-95"
            >
              <ModernVideoIcon className="w-4 h-4" />
              <span>Switch to Video Call</span>
            </button>
          ) : (
            <div className="h-10" />
          )}

          <div className="w-full flex items-center justify-around py-3 px-4 rounded-[28px] bg-white/12 backdrop-blur-xl border border-white/15 shadow-2xl">
            <CallControlButton
              compact
              icon={isMuted ? ModernMicOffIcon : ModernMicIcon}
              label={isMuted ? 'Unmute' : 'Mute'}
              active={isMuted}
              onClick={onToggleMute}
            />
            <CallControlButton
              compact
              icon={isSpeaker ? ModernSpeakerIcon : ModernSpeakerOffIcon}
              label="Speaker"
              active={isSpeaker}
              onClick={onToggleSpeaker}
            />
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={onEndCall}
                className="w-11 h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center text-white transition-transform active:scale-95 cursor-pointer shadow-lg shrink-0"
                aria-label="End call"
              >
                <ModernEndCallIcon className="w-5 h-5" />
              </button>
              <span className="text-[11px] font-medium text-white/75 leading-none">
                End
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
