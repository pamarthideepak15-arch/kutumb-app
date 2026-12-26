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
import CallDetailsSheet from '../common/CallDetailsSheet';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'missed', label: 'Missed' },
  { id: 'voice', label: 'Voice' },
  { id: 'video', label: 'Video' },
];

function groupConsecutiveLogs(logs) {
  const result = [];
  for (const log of logs) {
    const prev = result[result.length - 1];
    if (
      prev &&
      prev.direction === log.direction &&
      prev.type === log.type &&
      prev.status === log.status
    ) {
      prev.items.push(log);
    } else {
      result.push({ ...log, items: [log] });
    }
  }
  return result;
}

export default function HistoryScreen({
  callLogs,
  isStudentOnline = true,
  onStartCall,
  onOfflineAttempt,
  onNavigate,
  onLogout,
}) {
  const [historyFilter, setHistoryFilter] = useState('all');
  const [selectedEntry, setSelectedEntry] = useState(null);

  const missedCount = callLogs.filter((l) => l.status === 'cancelled').length;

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
        <div className="grid grid-cols-4 gap-1 p-1 rounded-[12px] bg-[#FDF4F1] border border-[#F2C9BE]">
          {FILTER_TABS.map((tab) => {
            const active = historyFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHistoryFilter(tab.id)}
                className={`py-1.5 rounded-[9px] text-[12.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#A04029] text-white font-semibold shadow-xs'
                    : 'text-[#665C54] hover:text-[#181411]'
                }`}
              >
                {tab.id === 'missed' && missedCount > 0
                  ? `${tab.label} (${missedCount})`
                  : tab.label}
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
              <div className="sticky top-0 z-10 px-5 pt-3 pb-2 bg-white/95 backdrop-blur-xs border-b border-[#FAE5DF] text-[12.5px] font-semibold text-[#7A2E1C]">
                {dateLabel}
              </div>

              {groupConsecutiveLogs(logs).map((log) => {
                const isMissed = log.status === 'cancelled';
                const isVideo = log.type === 'video';
                const isIncoming = log.direction === 'incoming';
                const count = log.items.length;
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
                const titleLabel = isMissed
                  ? `Missed ${isVideo ? 'video' : 'voice'}`
                  : `${isIncoming ? 'Incoming' : 'Outgoing'} ${
                      isVideo ? 'video' : 'voice'
                    }`;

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
                    className="flex items-center justify-between pl-5 pr-4 py-3.5 border-b border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors cursor-pointer"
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
                          {count > 1 ? ` (${count})` : ''}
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
                            <span className="px-1.5 py-0.5 rounded-[6px] bg-[#FAE5DF] text-[#7A2E1C] text-[11px] font-medium leading-none">
                              {log.duration}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isStudentOnline) {
                            onOfflineAttempt?.();
                            return;
                          }
                          onStartCall(isVideo ? 'video' : 'voice');
                        }}
                        className={`w-10 h-10 rounded-[10px] bg-[#FDF4F1] hover:bg-[#FAE5DF] flex items-center justify-center text-[#A04029] cursor-pointer transition-colors ${
                          !isStudentOnline ? 'opacity-40' : ''
                        }`}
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
