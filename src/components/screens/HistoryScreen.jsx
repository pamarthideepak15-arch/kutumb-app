import React, { useState } from 'react';
import {
  ModernPhoneIcon,
  ModernVideoIcon,
  ModernArrowUpRightIcon,
  ModernArrowDownLeftIcon,
  ModernClockIcon,
} from '../call/CallIcons';
import { COLORS } from '../../constants/theme';
import { groupLogsByDate } from '../../utils/formatters';
import AppHeader from '../common/AppHeader';
import BottomNav from '../common/BottomNav';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'missed', label: 'Missed' },
  { id: 'voice', label: 'Voice' },
  { id: 'video', label: 'Video' },
];

export default function HistoryScreen({
  callLogs,
  isStudentOnline = true,
  onStartCall,
  onNavigate,
  onLogout,
}) {
  const [historyFilter, setHistoryFilter] = useState('all');

  const filteredLogs = callLogs.filter((log) => {
    if (historyFilter === 'missed') return log.status === 'cancelled';
    if (historyFilter === 'voice') return log.type === 'voice';
    if (historyFilter === 'video') return log.type === 'video';
    return true;
  });

  const groupedLogs = groupLogsByDate(filteredLogs);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <AppHeader onLogout={onLogout} />

      {/* Clean Segmented Filter Tabs */}
      <div className="px-5 pt-3 pb-2 bg-white shrink-0">
        <div className="grid grid-cols-4 gap-1 p-1 rounded-[12px] bg-[#F0F9FF] border border-[#BAE6FD]">
          {FILTER_TABS.map((tab) => {
            const active = historyFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHistoryFilter(tab.id)}
                className={`py-1.5 rounded-[9px] text-[12.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0284C7] text-white font-semibold shadow-xs'
                    : 'text-[#665C54] hover:text-[#181411]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 overflow-y-auto no-scrollbar">
        {Object.entries(groupedLogs).length === 0 ? (
          <div className="py-20 text-center text-[14px] text-[#665C54]">
            No calls in this category.
          </div>
        ) : (
          Object.entries(groupedLogs).map(([dateLabel, logs]) => (
            <div key={dateLabel}>
              {/* Sticky Date Header */}
              <div className="sticky top-0 z-10 px-5 pt-3 pb-2 bg-white/95 backdrop-blur-xs border-b border-[#E0F2FE] text-[12.5px] font-semibold text-[#0369A1]">
                {dateLabel}
              </div>

              {logs.map((log) => {
                const isMissed = log.status === 'cancelled';
                const isVideo = log.type === 'video';
                const isIncoming = log.direction === 'incoming';
                const badgeBg = isMissed
                  ? '#FDECEC'
                  : isIncoming
                    ? '#E7F5EC'
                    : '#E0F2FE';
                const badgeColor = isMissed
                  ? COLORS.danger
                  : isIncoming
                    ? COLORS.online
                    : '#0284C7';
                const titleLabel = isMissed
                  ? `Missed ${isVideo ? 'video' : 'voice'}`
                  : `${isIncoming ? 'Incoming' : 'Outgoing'} ${
                      isVideo ? 'video' : 'voice'
                    }`;

                return (
                  <div
                    key={log.id}
                    className="flex items-center justify-between pl-5 pr-4 py-3.5 border-b border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: badgeBg }}
                      >
                        {isIncoming ? (
                          <ModernArrowDownLeftIcon
                            className="w-4 h-4"
                            style={{ color: badgeColor }}
                          />
                        ) : (
                          <ModernArrowUpRightIcon
                            className="w-4 h-4"
                            style={{ color: badgeColor }}
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[14.5px] font-semibold truncate"
                          style={{
                            color: isMissed
                              ? COLORS.danger
                              : COLORS.textPrimary,
                          }}
                        >
                          {titleLabel}
                        </div>
                        <div
                          className="flex items-center gap-2 text-[12px] text-[#665C54] mt-1"
                          style={{ fontVariantNumeric: 'tabular-nums' }}
                        >
                          <span className="inline-flex items-center gap-1">
                            <ModernClockIcon className="w-3.5 h-3.5 text-[#8C8C8C]" />
                            <span>{log.time}</span>
                          </span>
                          {log.duration && (
                            <span className="px-1.5 py-0.5 rounded-[6px] bg-[#E0F2FE] text-[#0369A1] text-[11px] font-medium leading-none">
                              {log.duration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center shrink-0">
                      <button
                        type="button"
                        disabled={!isStudentOnline}
                        onClick={() => onStartCall(isVideo ? 'video' : 'voice')}
                        className="w-10 h-10 rounded-[10px] bg-[#F0F9FF] hover:bg-[#E0F2FE] flex items-center justify-center text-[#0284C7] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        aria-label="Call back"
                      >
                        {isVideo ? (
                          <ModernVideoIcon className="w-[18px] h-[18px]" />
                        ) : (
                          <ModernPhoneIcon className="w-[17px] h-[17px]" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
      </main>

      <BottomNav active="history" onNavigate={onNavigate} />
    </div>
  );
}
