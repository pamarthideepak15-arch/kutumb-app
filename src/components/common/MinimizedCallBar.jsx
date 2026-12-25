import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ModernMaximizeIcon,
  ModernPhoneIcon,
  ModernEndCallIcon,
} from '../call/CallIcons';
import { STUDENT_PROFILE } from '../../data/mockData';
import { formatTimer } from '../../utils/formatters';

function clampPosition(x, y, parentW, parentH, elW, elH) {
  const minX = 12;
  const maxX = Math.max(minX, parentW - elW - 12);
  const minY = 44;
  const maxY = Math.max(minY, parentH - elH - 88);
  return {
    x: Math.max(minX, Math.min(maxX, x)),
    y: Math.max(minY, Math.min(maxY, y)),
  };
}

export default function MinimizedCallBar({
  visible,
  callType,
  callState,
  callSeconds,
  localStream,
  isCameraOff,
  isFrontCamera,
  onRestore,
  onEndCall,
}) {
  const [pos, setPos] = useState(null);
  const widgetRef = useRef(null);
  const videoRef = useRef(null);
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
    callType === 'video' &&
    Boolean(localStream?.getVideoTracks()?.length) &&
    !isCameraOff;

  useEffect(() => {
    if (visible && hasLiveVideo && videoRef.current) {
      videoRef.current.srcObject = localStream;
    }
  }, [visible, hasLiveVideo, localStream]);

  // Reset position when call ends so next call starts cleanly inside the frame
  useEffect(() => {
    if (!visible) {
      setPos(null);
    }
  }, [visible]);

  // Keep widget strictly clamped inside phone frame when callType switches or viewport resizes
  useLayoutEffect(() => {
    if (!visible || !pos) return;
    const clampNow = () => {
      const el = widgetRef.current;
      const parent = el?.offsetParent;
      if (!el || !parent) return;
      const parentW = parent.clientWidth;
      const parentH = parent.clientHeight;
      const elW = el.offsetWidth;
      const elH = el.offsetHeight;
      setPos((prev) => {
        if (!prev) return null;
        const clamped = clampPosition(prev.x, prev.y, parentW, parentH, elW, elH);
        const snapX =
          clamped.x + elW / 2 < parentW / 2
            ? 12
            : Math.max(12, parentW - elW - 12);
        if (prev.x === snapX && prev.y === clamped.y) return prev;
        return { x: snapX, y: clamped.y };
      });
    };

    clampNow();
    window.addEventListener('resize', clampNow);
    return () => window.removeEventListener('resize', clampNow);
  }, [visible, callType, pos]);

  if (!visible) return null;

  const handlePointerDown = (e) => {
    // Do not start drag if pressing the End Call button
    if (e.target.closest('[data-end-call="true"]')) return;

    const el = widgetRef.current;
    const parent = el?.offsetParent;
    if (!el || !parent) return;

    // offsetLeft / offsetTop are exact coordinates inside offsetParent (ignoring parent borders)
    const currentX = el.offsetLeft;
    const currentY = el.offsetTop;
    el.style.transition = 'none';
    el.style.willChange = 'transform';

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

    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return;

    const el = widgetRef.current;
    const parent = el?.offsetParent;
    if (!el || !parent) return;

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }

    const clamped = clampPosition(
      dragRef.current.origX + dx,
      dragRef.current.origY + dy,
      parent.clientWidth,
      parent.clientHeight,
      el.offsetWidth,
      el.offsetHeight
    );

    dragRef.current.latestX = clamped.x;
    dragRef.current.latestY = clamped.y;

    // GPU-accelerated transform during drag (no React re-render per frame)
    const tx = clamped.x - dragRef.current.origX;
    const ty = clamped.y - dragRef.current.origY;
    el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.dragging) return;
    const wasTap = !dragRef.current.moved;
    const { latestX, latestY } = dragRef.current;
    dragRef.current.dragging = false;

    const el = widgetRef.current;
    const parent = el?.offsetParent;
    try {
      el?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (el) {
      el.style.transform = '';
      el.style.willChange = 'auto';
      el.style.transition =
        'left 220ms cubic-bezier(0.22, 1, 0.36, 1), top 220ms cubic-bezier(0.22, 1, 0.36, 1)';
    }

    if (wasTap) {
      onRestore();
    } else if (el && parent) {
      const parentW = parent.clientWidth;
      const parentH = parent.clientHeight;
      const elW = el.offsetWidth;
      const elH = el.offsetHeight;
      const clamped = clampPosition(latestX, latestY, parentW, parentH, elW, elH);
      const snapX =
        clamped.x + elW / 2 < parentW / 2
          ? 12
          : Math.max(12, parentW - elW - 12);
      setPos({ x: snapX, y: clamped.y });
    }
  };

  const positionStyle = pos
    ? { top: pos.y, left: pos.x }
    : { bottom: 92, right: 12 };

  // WhatsApp-style draggable vertical floating Video PiP
  if (callType === 'video') {
    return (
      <div
        ref={widgetRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="Tap to return · Drag to move"
        className="absolute z-40 w-[98px] h-[142px] rounded-[16px] overflow-hidden border border-white/25 shadow-[0_12px_32px_rgba(18,14,12,0.42)] cursor-grab active:cursor-grabbing touch-none select-none"
        style={{
          ...positionStyle,
          background:
            'radial-gradient(circle at 50% 42%, #3A271E 0%, #1F1612 60%, #100C0A 100%)',
        }}
      >
        <div className="w-full h-full flex flex-col items-center justify-center relative pointer-events-none">
          {hasLiveVideo ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`absolute inset-0 w-full h-full object-cover ${
                  isFrontCamera ? '-scale-x-100' : ''
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/65 to-transparent" />
            </>
          ) : (
            <>
              <div className="w-11 h-11 rounded-full bg-white/12 border border-white/15 flex items-center justify-center text-[14px] font-semibold text-white">
                {STUDENT_PROFILE.initials}
              </div>
              <span className="text-[11px] font-medium text-white/80 mt-1.5 truncate max-w-[80px]">
                {STUDENT_PROFILE.name}
              </span>
            </>
          )}

          {/* Top timer badge */}
          <span
            className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[6px] bg-black/55 backdrop-blur-xs text-[10px] font-medium text-white"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <span>
              {callState === 'calling' ? 'Dialing' : formatTimer(callSeconds)}
            </span>
          </span>

          {/* Expand hint */}
          <span className="absolute bottom-2 left-2 z-10 w-6 h-6 rounded-[8px] bg-black/55 flex items-center justify-center text-white/90">
            <ModernMaximizeIcon className="w-3 h-3" />
          </span>
        </div>

        {onEndCall && (
          <button
            type="button"
            data-end-call="true"
            onClick={(e) => {
              e.stopPropagation();
              onEndCall();
            }}
            className="absolute bottom-2 right-2 w-7 h-7 rounded-[8px] bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center text-white cursor-pointer shadow-md transition-transform active:scale-95"
            aria-label="End video call"
          >
            <ModernEndCallIcon className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  }

  // Draggable compact floating Voice Call pill
  return (
    <div
      ref={widgetRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title="Tap to return · Drag to move"
      className="absolute z-40 flex items-center gap-3 pl-2.5 pr-2 py-2 rounded-[16px] bg-[#7A3522] border border-[#8D432E]/60 text-white shadow-[0_10px_28px_rgba(122,53,34,0.35)] cursor-grab active:cursor-grabbing touch-none select-none"
      style={positionStyle}
    >
      <div className="flex items-center gap-2 pointer-events-none">
        <ModernMaximizeIcon className="w-3.5 h-3.5 text-white/75 shrink-0" />

        <span className="relative w-8 h-8 rounded-[10px] bg-white/15 flex items-center justify-center text-white shrink-0">
          <ModernPhoneIcon className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
        </span>

        <div className="min-w-0 pr-1">
          <div className="text-[12.5px] font-semibold leading-tight text-white truncate">
            {STUDENT_PROFILE.name}
          </div>
          <div
            className="text-[11px] font-medium text-white/85 mt-0.5 leading-none"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {callState === 'calling'
              ? 'Dialing…'
              : callState === 'incoming'
                ? 'Ringing…'
                : formatTimer(callSeconds)}
          </div>
        </div>
      </div>

      {onEndCall && (
        <button
          type="button"
          data-end-call="true"
          onClick={(e) => {
            e.stopPropagation();
            onEndCall();
          }}
          className="w-8 h-8 rounded-[10px] bg-[#DC2626] hover:bg-[#B91C1C] flex items-center justify-center text-white cursor-pointer shrink-0 transition-transform active:scale-95"
          aria-label="End voice call"
        >
          <ModernEndCallIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
