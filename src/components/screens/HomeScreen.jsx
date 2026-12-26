import React, { useState } from 'react';
import { BellAlertIcon } from '@heroicons/react/20/solid';
import {
  ModernPhoneIcon,
  ModernVideoIcon,
  ModernArrowUpRightIcon,
  ModernArrowDownLeftIcon,
  ModernChevronRightIcon,
  ModernCloseIcon,
  ModernClockIcon,
} from '../call/CallIcons';
import { COLORS } from '../../constants/theme';
import { PARENT_PROFILE, STUDENT_PROFILE } from '../../data/mockData';
import AppHeader from '../common/AppHeader';
import BottomNav from '../common/BottomNav';
import CallDetailsSheet from '../common/CallDetailsSheet';

export default function HomeScreen({
  callLogs,
  isStudentOnline = true,
  showRingBanner,
  onDismissRingBanner,
  onAllowRingBanner,
  onStartCall,
  onOfflineAttempt,
  onNavigate,
  onLogout,
}) {
  const [selectedEntry, setSelectedEntry] = useState(null);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <AppHeader onLogout={onLogout} />

      <main className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-4">
        {/* Parent Greeting & Hostel Calling Hours Chip */}
        <div className="mb-4 px-0.5">
          <h1 className="text-[20px] font-semibold tracking-[-0.02em] text-[#181411] leading-tight">
            Hi, {PARENT_PROFILE.name}
          </h1>
          <div className="mt-1.5">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border text-[12px] font-medium whitespace-nowrap ${
                isStudentOnline
                  ? 'bg-[#E7F5EC] border-[#CBE7D4] text-[#236B3B]'
                  : 'bg-[#FDECEC] border-[#F5C2C2] text-[#B3261E]'
              }`}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isStudentOnline ? 'bg-[#22C55E]' : 'bg-[#DC2626]'
                }`}
              />
              <span>
                {isStudentOnline ? 'Calls open' : 'Calls closed'} ·{' '}
                {STUDENT_PROFILE.callingHours}
              </span>
            </span>
          </div>
        </div>

        {/* Primary Student Card with Wrap-Around Room Ribbon */}
        <section className="relative bg-white rounded-[20px] border border-[#F2C9BE] shadow-[0_6px_22px_rgba(24,20,17,0.05)]">
          {/* Soft-Filled Card Header Strip */}
          <div className="relative flex items-center justify-between gap-2 pr-4 py-2.5 bg-[#FAE5DF] border-b border-[#F2C9BE] rounded-t-[19px]">
            {/* Wrap-Around Hostel Ribbon */}
            <div className="relative -ml-2 shrink-0">
                <div
                  className="pl-4 pr-4 py-1 text-[12px] font-semibold tracking-[0.01em] shadow-xs"
                  style={{
                    backgroundColor: '#A04029',
                    color: '#FFFFFF',
                    clipPath:
                      'polygon(0 0, 100% 0, calc(100% - 7px) 50%, 100% 100%, 0 100%)',
                    borderTopLeftRadius: '4px',
                  }}
                >
                  {STUDENT_PROFILE.hostel}
                </div>
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-[6px] w-0 h-0 border-t-[6px] border-t-[#6B2717] border-l-[8px] border-l-transparent"
                />
              </div>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[8px] border text-[11.5px] font-medium shrink-0 ${
                isStudentOnline
                  ? 'bg-[#E7F5EC] border-[#CBE7D4] text-[#236B3B]'
                  : 'bg-[#FDECEC] border-[#F5C2C2] text-[#B3261E]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isStudentOnline ? 'bg-[#22C55E]' : 'bg-[#DC2626]'
                }`}
              />
              <span>{isStudentOnline ? 'Online' : 'Offline'}</span>
            </span>
          </div>

          <div className="p-4">
            {/* Initials Badge + Student Name + Room Chip */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[10px] bg-[#FAE5DF] border border-[#F2C9BE] flex items-center justify-center text-[13.5px] font-bold tracking-[-0.01em] text-[#7A2E1C] shrink-0">
                  {STUDENT_PROFILE.initials}
                </div>

                <div className="min-w-0">
                  <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#181411] leading-tight truncate">
                    {STUDENT_PROFILE.name}
                  </h2>
                  <p className="text-[12.5px] text-[#665C54] mt-0.5 truncate">
                    {STUDENT_PROFILE.grade}
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-[8px] bg-[#FDF4F1] border border-[#F2C9BE] text-[#A04029] text-[12px] font-semibold shrink-0">
                {STUDENT_PROFILE.room}
              </span>
            </div>

            {/* Compact Call Action Buttons (Video = Left/Light, Voice = Right/Dark) */}
            <div className="grid grid-cols-2 gap-2.5 mt-3.5">
              <button
                type="button"
                disabled={!isStudentOnline}
                onClick={() => onStartCall('video')}
                className="h-[42px] rounded-[12px] px-3 flex items-center justify-center gap-2 bg-[#FFF9F7] border border-[#F2C9BE] hover:bg-[#FDF4F1] transition-all active:scale-[0.98] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A04029]"
                style={{ color: '#A04029' }}
              >
                <span className="w-6 h-6 rounded-[8px] bg-[#FAE5DF] flex items-center justify-center shrink-0">
                  <ModernVideoIcon className="w-3.5 h-3.5 text-[#A04029]" />
                </span>
                <span className="text-[13.5px] font-medium leading-none">
                  Video Call
                </span>
              </button>

              <button
                type="button"
                disabled={!isStudentOnline}
                onClick={() => onStartCall('voice')}
                className="h-[42px] rounded-[12px] px-3 flex items-center justify-center gap-2 text-white transition-transform active:scale-[0.98] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A04029]"
                style={{ backgroundColor: '#A04029' }}
              >
                <span className="w-6 h-6 rounded-[8px] bg-white/18 flex items-center justify-center shrink-0">
                  <ModernPhoneIcon className="w-3.5 h-3.5 text-white" />
                </span>
                <span className="text-[13.5px] font-medium leading-none">
                  Voice Call
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mt-6">
          <div className="flex items-center justify-between px-0.5 mb-2.5">
            <h3 className="text-[13px] font-semibold text-[#5C524A]">
              Recent Calls
            </h3>
            <button
              onClick={() => onNavigate('history')}
              className="text-[12.5px] font-semibold text-[#A04029] flex items-center gap-0.5 cursor-pointer"
            >
              All history
              <ModernChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-[16px] border border-[#E5E5E5] divide-y divide-[#F0F0F0] overflow-hidden">
            {callLogs.slice(0, 3).map((log) => {
              const isMissed = log.status === 'cancelled';
              const isIncoming = log.direction === 'incoming';
              const DirectionIcon = isIncoming
                ? ModernArrowDownLeftIcon
                : ModernArrowUpRightIcon;
              const badgeBg = isMissed
                ? '#FDECEC'
                : isIncoming
                  ? '#E7F5EC'
                  : '#FAE5DF';
              const badgeColor = isMissed
                ? COLORS.danger
                : isIncoming
                  ? COLORS.online
                  : '#A04029';

              return (
                <div
                  key={log.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedEntry(log)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedEntry(log);
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-3.5 transition-colors text-left hover:bg-[#FAFAFA] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: badgeBg }}
                    >
                      <DirectionIcon
                        className="w-4 h-4"
                        style={{ color: badgeColor }}
                      />
                    </span>
                    <div>
                      <div
                        className="text-[14px] font-semibold"
                        style={{
                          color: isMissed ? COLORS.danger : COLORS.textPrimary,
                        }}
                      >
                        {isMissed
                          ? 'Missed'
                          : log.direction === 'incoming'
                            ? 'Incoming'
                            : 'Outgoing'}{' '}
                        {log.type === 'video' ? 'video' : 'voice'}
                      </div>
                      <div
                        className="flex items-center gap-2 text-[12px] text-[#737373] mt-1"
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        <span className="inline-flex items-center gap-1">
                          <ModernClockIcon className="w-3.5 h-3.5 text-[#8C8C8C]" />
                          <span>
                            {log.dateGroup}, {log.time}
                          </span>
                        </span>
                        {log.duration && (
                          <span className="px-1.5 py-0.5 rounded-[6px] bg-[#FAE5DF] text-[#7A2E1C] text-[11px] font-medium leading-none">
                            {log.duration}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isStudentOnline) {
                        onOfflineAttempt?.();
                        return;
                      }
                      onStartCall(log.type === 'video' ? 'video' : 'voice');
                    }}
                    className={`w-9 h-9 rounded-[10px] bg-[#FDF4F1] hover:bg-[#FAE5DF] flex items-center justify-center text-[#A04029] cursor-pointer transition-colors ${
                      !isStudentOnline ? 'opacity-45' : ''
                    }`}
                    aria-label="Call back"
                  >
                    {log.type === 'video' ? (
                      <ModernVideoIcon className="w-4 h-4" />
                    ) : (
                      <ModernPhoneIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Compact Ringtone Permission Card Below Recent Calls */}
        {showRingBanner && (
          <div className="mt-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-[14px] bg-[#FDF4F1] border border-[#F2C9BE]">
            <div className="flex items-center gap-2 min-w-0">
              <BellAlertIcon className="w-4 h-4 text-[#A04029] shrink-0" />
              <span className="text-[12.5px] font-medium text-[#5E2214] truncate">
                Turn on call ringtone
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onAllowRingBanner}
                className="px-3 py-1 rounded-[10px] bg-[#A04029] hover:bg-[#85331F] text-[12px] font-medium text-white shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                Enable
              </button>
              <button
                type="button"
                onClick={onDismissRingBanner}
                className="w-6 h-6 rounded-[8px] flex items-center justify-center text-[#A04029]/70 hover:text-[#5E2214] hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Dismiss"
              >
                <ModernCloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </main>

      <BottomNav active="home" onNavigate={onNavigate} />

      <CallDetailsSheet
        entry={selectedEntry}
        isStudentOnline={isStudentOnline}
        onClose={() => setSelectedEntry(null)}
        onStartCall={onStartCall}
        onOfflineAttempt={onOfflineAttempt}
      />
    </div>
  );
}
