import React, { useEffect, useRef, useState } from 'react';
import {
  ModernArrowDownLeftIcon,
  ModernArrowUpRightIcon,
  ModernClockIcon,
  ModernCloseIcon,
  ModernPhoneIcon,
  ModernVideoIcon,
} from '../call/CallIcons';
import { COLORS } from '../../constants/theme';
import { STUDENT_PROFILE } from '../../data/mockData';

export default function CallDetailsSheet({
  entry,
  isStudentOnline = true,
  onClose,
  onStartCall,
  onOfflineAttempt,
}) {
  const listRef = useRef(null);
  const [scrollThumb, setScrollThumb] = useState({ show: false, top: 0, height: 32 });

  const updateScrollThumb = () => {
    const el = listRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight + 2) {
      setScrollThumb({ show: false, top: 0, height: 32 });
      return;
    }
    const trackHeight = clientHeight - 16;
    const thumbHeight = Math.max(24, Math.round((clientHeight / scrollHeight) * trackHeight));
    const maxTop = trackHeight - thumbHeight;
    const ratio = scrollTop / (scrollHeight - clientHeight);
    setScrollThumb({
      show: true,
      top: Math.round(ratio * maxTop),
      height: thumbHeight,
    });
  };

  useEffect(() => {
    if (!entry) return;
    updateScrollThumb();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  const items = entry.items && entry.items.length > 0 ? entry.items : [entry];
  const isMissed = entry.status === 'cancelled';
  const isVideo = entry.type === 'video';
  const isIncoming = entry.direction === 'incoming';
  const badgeBg = isMissed
    ? '#FDECEC'
    : isIncoming
      ? '#E7F5EC'
      : '#D6F5EA';
  const badgeColor = isMissed
    ? COLORS.danger
    : isIncoming
      ? COLORS.online
      : '#00AB81';
  const titleLabel = isMissed
    ? `Missed ${isVideo ? 'video' : 'voice'}`
    : `${isIncoming ? 'Incoming' : 'Outgoing'} ${isVideo ? 'video' : 'voice'}`;

  const handleCall = (type) => {
    if (!isStudentOnline) {
      onOfflineAttempt?.();
      return;
    }
    onClose();
    onStartCall(type);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-end justify-center bg-[#181411]/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-details-title"
    >
      <div
        className="w-full bg-white rounded-t-[24px] px-5 pt-3 pb-[max(24px,env(safe-area-inset-bottom))] shadow-2xl border-t border-[#A7E8D2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="w-10 h-1 rounded-full bg-[#E5E5E5] mx-auto mb-3.5" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: badgeBg }}
            >
              {isIncoming ? (
                <ModernArrowDownLeftIcon
                  className="w-5 h-5"
                  style={{ color: badgeColor }}
                />
              ) : (
                <ModernArrowUpRightIcon
                  className="w-5 h-5"
                  style={{ color: badgeColor }}
                />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="call-details-title"
                className="text-[16px] font-semibold truncate"
                style={{ color: isMissed ? COLORS.danger : COLORS.textPrimary }}
              >
                {titleLabel}
                {items.length > 1 ? ` (${items.length})` : ''}
              </h2>
              <p className="text-[12.5px] text-[#665C54] mt-0.5 truncate">
                {STUDENT_PROFILE.name} · {STUDENT_PROFILE.room} ·{' '}
                {STUDENT_PROFILE.hostel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-[10px] bg-[#EDFBF6] hover:bg-[#D6F5EA] flex items-center justify-center text-[#00AB81] cursor-pointer shrink-0 transition-colors"
            aria-label="Close call details"
          >
            <ModernCloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Call attempts list with custom app-themed scrollbar */}
        <div className="relative mt-4 rounded-[14px] border border-[#A7E8D2] bg-[#EDFBF6]/55 overflow-hidden">
          <div
            ref={listRef}
            onScroll={updateScrollThumb}
            className={`max-h-[180px] overflow-y-auto no-scrollbar divide-y divide-[#D6F5EA] ${
              scrollThumb.show ? 'pr-3' : ''
            }`}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-3.5 py-2.5 text-[13px]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                <div className="flex items-center gap-2 text-[#181411] font-medium">
                  <ModernClockIcon className="w-3.5 h-3.5 text-[#8C8C8C]" />
                  <span>
                    {item.dateGroup}, {item.time}
                  </span>
                </div>
                {item.duration ? (
                  <span className="px-2 py-0.5 rounded-[6px] bg-[#D6F5EA] text-[#006B50] text-[11.5px] font-semibold">
                    {item.duration}
                  </span>
                ) : (
                  <span className="text-[12px] font-medium text-[#C62828]">
                    Not answered
                  </span>
                )}
              </div>
            ))}
          </div>

          {scrollThumb.show && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 right-1.5 w-1 rounded-full bg-[#D6F5EA]"
            >
              <div
                className="w-full rounded-full bg-[#00AB81] transition-[top] duration-75"
                style={{
                  height: scrollThumb.height,
                  transform: `translateY(${scrollThumb.top}px)`,
                }}
              />
            </div>
          )}
        </div>

        {/* Call Back Actions */}
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => handleCall('video')}
            className={`h-[44px] rounded-[12px] px-3 flex items-center justify-center gap-2 bg-[#F5FEFA] border border-[#A7E8D2] hover:bg-[#EDFBF6] transition-all active:scale-[0.98] cursor-pointer ${
              !isStudentOnline ? 'opacity-50' : ''
            }`}
            style={{ color: '#00AB81' }}
          >
            <ModernVideoIcon className="w-4 h-4" />
            <span className="text-[13.5px] font-semibold">Video Call</span>
          </button>

          <button
            type="button"
            onClick={() => handleCall('voice')}
            className={`h-[44px] rounded-[12px] px-3 flex items-center justify-center gap-2 text-white transition-all active:scale-[0.98] cursor-pointer ${
              !isStudentOnline ? 'opacity-50' : ''
            }`}
            style={{ backgroundColor: '#00AB81' }}
          >
            <ModernPhoneIcon className="w-4 h-4" />
            <span className="text-[13.5px] font-semibold">Voice Call</span>
          </button>
        </div>
      </div>
    </div>
  );
}
