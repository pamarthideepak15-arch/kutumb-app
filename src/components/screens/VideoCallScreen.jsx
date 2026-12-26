import React, { useEffect, useRef, useState } from 'react';
import { STUDENT_PROFILE } from '../../data/mockData';
import { formatTimer } from '../../utils/formatters';
import CallControlButton from '../call/CallControlButton';
import CallWallpaperPattern from '../call/CallWallpaperPattern';
import {
  ModernVideoIcon,
  ModernVideoOffIcon,
  ModernMicIcon,
  ModernMicOffIcon,
  ModernSpeakerIcon,
  ModernSpeakerOffIcon,
  ModernEndCallIcon,
  ModernFlipCameraIcon,
  ModernPhoneIcon,
  ModernMinimizeIcon,
} from '../call/CallIcons';

export default function VideoCallScreen({
  callState,
  callSeconds,
  isMuted,
  isSpeaker,
  isCameraOff,
  isFrontCamera,
  localStream,
  onToggleMute,
  onToggleSpeaker,
  onToggleCamera,
  onFlipCamera,
  onSwitchToVoice,
  onMinimize,
  onEndCall,
  isNativePip = false,
}) {
  const mainVideoRef = useRef(null);
  const pipVideoRef = useRef(null);
  const containerRef = useRef(null);
  const pipRef = useRef(null);

  // Swap between Remote Kiosk (default main) and Self-View
  const [isSelfMain, setIsSelfMain] = useState(false);

  // Draggable PiP position (defaults to top-right)
  const [pipPos, setPipPos] = useState(null);
  const dragRef = useRef({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    latestX: 0,
    latestY: 0,
  });

  const hasLiveVideo =
    Boolean(localStream) &&
    localStream.getVideoTracks().length > 0 &&
    !isCameraOff;

  useEffect(() => {
    if (isSelfMain && mainVideoRef.current && localStream) {
      mainVideoRef.current.srcObject = localStream;
    } else if (!isSelfMain && pipVideoRef.current && localStream) {
      pipVideoRef.current.srcObject = localStream;
    }
  }, [localStream, isCameraOff, isSelfMain]);

  const handlePipPointerDown = (e) => {
    if (e.target.closest('button')) return;

    const container = containerRef.current;
    const pipEl = pipRef.current;
    if (!container || !pipEl) return;

    const currentX = pipEl.offsetLeft;
    const currentY = pipEl.offsetTop;
    pipEl.style.transition = 'none';
    pipEl.style.willChange = 'transform';

    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: currentX,
      origY: currentY,
      latestX: currentX,
      latestY: currentY,
    };

    pipEl.setPointerCapture(e.pointerId);
  };

  const handlePipPointerMove = (e) => {
    if (!dragRef.current.dragging || !containerRef.current || !pipRef.current) return;

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }

    const containerW = containerRef.current.clientWidth;
    const containerH = containerRef.current.clientHeight;
    const pipW = 96;
    const pipH = 136;

    const nextX = Math.max(
      12,
      Math.min(containerW - pipW - 12, dragRef.current.origX + dx)
    );
    const nextY = Math.max(
      96,
      Math.min(containerH - pipH - 110, dragRef.current.origY + dy)
    );

    dragRef.current.latestX = nextX;
    dragRef.current.latestY = nextY;
    pipRef.current.style.transform = `translate3d(${nextX - dragRef.current.origX}px, ${nextY - dragRef.current.origY}px, 0)`;
  };

  const handlePipPointerUp = (e) => {
    if (!dragRef.current.dragging) return;
    const wasTap = !dragRef.current.moved;
    const { latestX, latestY } = dragRef.current;
    dragRef.current.dragging = false;

    const pipEl = pipRef.current;
    try {
      pipEl?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (pipEl) {
      pipEl.style.transform = '';
      pipEl.style.willChange = 'auto';
    }

    if (wasTap) {
      setIsSelfMain((prev) => !prev);
    } else {
      setPipPos({ x: latestX, y: latestY });
    }
  };

  const renderRemoteStage = (isMini) => (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #0F4233 0%, #0B2E24 55%, #061712 100%)',
      }}
    >
      {!isMini && callState === 'calling' && <CallWallpaperPattern />}
      {(callState === 'calling' || isMini) && (
        <div
          className={`${
            isMini ? 'w-12 h-12 text-[15px]' : 'w-24 h-24 text-[28px]'
          } rounded-full bg-white/10 border border-white/15 flex items-center justify-center font-semibold text-white/90 shadow-xl`}
        >
          {STUDENT_PROFILE.initials}
        </div>
      )}
      {!isMini && callState === 'calling' && (
        <p className="mt-4 text-[13px] font-medium text-white/75">
          Calling {STUDENT_PROFILE.name}…
        </p>
      )}
      {!isMini && callState === 'connected' && (
        <p className="text-[12.5px] font-medium text-white/30">
          Remote video stream
        </p>
      )}
    </div>
  );

  const renderSelfStage = (isMini) => {
    if (isCameraOff) {
      return (
        <div className="relative w-full h-full bg-[#181411] flex flex-col items-center justify-center overflow-hidden">
          {!isMini && <CallWallpaperPattern />}
          <ModernVideoOffIcon
            className={`${isMini ? 'w-5 h-5' : 'w-10 h-10'} relative z-10 text-white/50`}
          />
          {!isMini && (
            <span className="relative z-10 text-[13px] text-white/55 mt-2">
              Camera off
            </span>
          )}
        </div>
      );
    }
    if (hasLiveVideo) {
      return (
        <video
          ref={isMini ? pipVideoRef : mainVideoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${
            isFrontCamera ? '-scale-x-100' : ''
          }`}
        />
      );
    }
    return (
      <div className="w-full h-full bg-[#3E322B] flex flex-col items-center justify-center">
        <span
          className={`${
            isMini ? 'text-[11.5px]' : 'text-[16px]'
          } font-semibold text-white/85`}
        >
          You
        </span>
        <span
          className={`${
            isMini ? 'text-[10px]' : 'text-[12px]'
          } text-white/55 mt-0.5`}
        >
          {isFrontCamera ? 'Front' : 'Rear'}
        </span>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex flex-col justify-between bg-[#061712] text-white overflow-hidden select-none"
    >
      {/* Main Full-Screen Video Stage (Remote by default, or Self when tapped) */}
      <div className="absolute inset-0">
        {isSelfMain ? renderSelfStage(false) : renderRemoteStage(false)}
      </div>

      {/* Top Bar: Minimize on Left, Centered Name & Timer (Unobstructed Video) */}
      <div className="relative z-10 flex items-start justify-between px-5 pt-12 pointer-events-none">
        <button
          type="button"
          onClick={onMinimize}
          className="pointer-events-auto w-10 h-10 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-white cursor-pointer transition-colors"
          aria-label="Minimize call"
        >
          <ModernMinimizeIcon className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[11.5px] font-medium text-white/85">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                callState === 'calling'
                  ? 'bg-[#F59E0B] animate-pulse'
                  : 'bg-[#22C55E]'
              }`}
            />
            <span>
              {callState === 'calling' ? 'Dialing…' : 'Video Call'}
            </span>
          </span>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] mt-2 drop-shadow-xs">
            {isSelfMain ? 'You' : STUDENT_PROFILE.name}
          </h1>
          <p
            className="text-[13px] font-medium text-white/85 mt-0.5"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {callState === 'calling' ? 'Calling…' : formatTimer(callSeconds)}
          </p>
        </div>

        <div className="w-10" />
      </div>

      {/* Draggable & Tap-to-Swap PiP Window */}
      {!isNativePip && (
        <div
          ref={pipRef}
          onPointerDown={handlePipPointerDown}
          onPointerMove={handlePipPointerMove}
          onPointerUp={handlePipPointerUp}
          onPointerCancel={handlePipPointerUp}
          title="Tap to swap · Drag to move"
          className="absolute z-20 w-[96px] h-[136px] rounded-[18px] overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing touch-none select-none"
          style={{
            top: pipPos ? pipPos.y : 112,
            left: pipPos ? pipPos.x : undefined,
            right: pipPos ? undefined : 20,
            border: '1.5px solid rgba(255,255,255,0.28)',
          }}
        >
          {isSelfMain ? renderRemoteStage(true) : renderSelfStage(true)}
        </div>
      )}

      {/* Bottom Thumb-Reach Zone: Exact Same Height & Dock Alignment as AudioCallScreen */}
      {!isNativePip && (
        <div className="relative z-10 px-5 pb-8 flex flex-col items-center gap-3">
          {callState === 'connected' ? (
            <button
              type="button"
              onClick={onSwitchToVoice}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/14 hover:bg-white/22 backdrop-blur-md border border-white/15 text-[13px] font-medium text-white cursor-pointer transition-all active:scale-95"
            >
              <ModernPhoneIcon className="w-4 h-4" />
              <span>Switch to Voice Call</span>
            </button>
          ) : (
            <div className="h-10" />
          )}

          <div className="w-full flex items-center justify-around py-3 px-3 rounded-[28px] bg-white/12 backdrop-blur-xl border border-white/15 shadow-2xl">
            <CallControlButton
              compact
              icon={isMuted ? ModernMicOffIcon : ModernMicIcon}
              label="Mute"
              active={isMuted}
              onClick={onToggleMute}
            />
            <CallControlButton
              compact
              icon={isCameraOff ? ModernVideoOffIcon : ModernVideoIcon}
              label="Camera"
              active={isCameraOff}
              onClick={onToggleCamera}
            />
            <CallControlButton
              compact
              icon={ModernFlipCameraIcon}
              label="Flip"
              active={!isFrontCamera}
              onClick={onFlipCamera}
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
                className="w-11 h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center text-white cursor-pointer shrink-0 shadow-lg transition-transform active:scale-95"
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
