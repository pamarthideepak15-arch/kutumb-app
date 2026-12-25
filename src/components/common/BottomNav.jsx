import React from 'react';
import { HomeIcon, ClockIcon } from '@heroicons/react/24/solid';
import { COLORS } from '../../constants/theme';

export default function BottomNav({ active, onNavigate }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'history', label: 'Call History', icon: ClockIcon },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="px-4 pb-3.5 pt-1.5 bg-transparent shrink-0"
    >
      <div className="flex items-center gap-1.5 p-1.5 bg-white/88 backdrop-blur-md rounded-[22px] border border-[#E8E2DC] shadow-[0_8px_28px_rgba(24,20,17,0.07)]">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-2 rounded-[16px] gap-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                isActive
                  ? 'bg-[#EDE9FE]'
                  : 'hover:bg-[#FAFAFA]'
              }`}
            >
              <Icon
                className="w-[20px] h-[20px]"
                style={{
                  color: isActive ? COLORS.brandPrimary : '#737373',
                }}
              />
              <span
                className={`text-[11.5px] tracking-[-0.01em] ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
                style={{
                  color: isActive ? COLORS.brandPrimary : '#737373',
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
