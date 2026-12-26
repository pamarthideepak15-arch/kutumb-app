import React, { useEffect, useRef, useState } from 'react';
import {
  ModernArrowDownLeftIcon,
  ModernArrowUpRightIcon,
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
  const [scrollThumb, setScrollThumb] = useState({
    show: false,
    top: 0,
    height: 32,
  });

  const updateScrollThumb = () => {
    const el = listRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight + 2) {
      setScrollThumb({ show: false, top: 0, height: 32 });
      return;
    }
    const trackHeight = clientHeight - 16;
    const thumbHeight = Math.max(
      24,
      Math.round((clientHeight / scrollHeight) * trackHeight)
    );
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
      className="absolute inset-0 z-50 flex items-end justify-center bg-[#181411]/40"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-details-title"
    >
      <div
        className="w-full bg-white rounded-t-[24px] pt-3 pb-[max(20px,env(safe-area-inset-bottom))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="w-9 h-1 rounded-full bg-[#D4D4D4] mx-auto mb-4" />

        {/* Header: Initials Circle + Name + Quick Call Icons */}
        <div className="flex items-center justify-between px-5 pb-4 border-b border-[#EFEFEF]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#D6F5EA] flex items-center justify-center text-[15px] font-semibold text-[#006B50] shrink-0">
              {STUDENT_PROFILE.initials}
            </div>
            <h2
              id="call-details-title"
              className="text-[18px] font-semibold text-[#181411] truncate"
            >
              {STUDENT_PROFILE.name}
            </h2>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleCall('voice')}
              className={`w-10 h-10 rounded-full hover:bg-[#EDFBF6] flex items-center justify-center text-[#00AB81] cursor-pointer transition-colors ${
                !isStudentOnline ? 'opacity-45' : ''
              }`}
              aria-label="Voice call"
            >
              <ModernPhoneIcon className="w-[19px] h-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => handleCall('video')}
              className={`w-10 h-10 rounded-full hover:bg-[#EDFBF6] flex items-center justify-center text-[#00AB81] cursor-pointer transition-colors ${
                !isStudentOnline ? 'opacity-45' : ''
              }`}
              aria-label="Video call"
            >
              <ModernVideoIcon className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        {/* Clean Flat Call Attempts List */}
        <div className="relative">
          <div
            ref={listRef}
            onScroll={updateScrollThumb}
            className={`max-h-[240px] overflow-y-auto no-scrollbar divide-y divide-[#F5F5F5] ${
              scrollThumb.show ? 'pr-3' : ''
            }`}
          >
            {items.map((item) => {
              const isMissed = item.status === 'cancelled';
              const isVideo = item.type === 'video';
              const isIncoming = item.direction === 'incoming';
              const arrowColor = isMissed ? COLORS.danger : COLORS.online;
              const callTypeLabel = isMissed
                ? `Missed ${isVideo ? 'video' : 'voice'} call`
                : `${isIncoming ? 'Incoming' : 'Outgoing'} ${
                    isVideo ? 'video' : 'voice'
                  } call`;

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {isIncoming ? (
                      <ModernArrowDownLeftIcon
                        className="w-[18px] h-[18px] shrink-0"
                        style={{ color: arrowColor }}
                      />
                    ) : (
                      <ModernArrowUpRightIcon
                        className="w-[18px] h-[18px] shrink-0"
                        style={{ color: arrowColor }}
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-[15px] font-medium text-[#181411] truncate">
                        {callTypeLabel}
                      </div>
                      <div
                        className="text-[13px] text-[#737373] mt-0.5"
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {item.dateGroup}, {item.time}
                      </div>
                    </div>
                  </div>

                  {item.duration && (
                    <span
                      className="text-[13px] text-[#737373] shrink-0 ml-3"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {item.duration}
                    </span>
                  )}
                </div>
              );
            })}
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
      </div>
    </div>
  );
}
