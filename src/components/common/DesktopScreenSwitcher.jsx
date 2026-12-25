import React from 'react';

export default function DesktopScreenSwitcher({
  currentScreen,
  isStudentOnline,
  onToggleStudentOnline,
  onSelectScreen,
  onStartCall,
  onSimulateIncoming,
}) {
  const items = [
    { id: 'login', label: 'Login' },
    { id: 'otp', label: 'OTP' },
    { id: 'home', label: 'Home' },
    { id: 'history', label: 'Call History' },
    {
      id: 'incoming-call',
      label: 'Incoming',
      action: () => onSimulateIncoming('video'),
    },
    {
      id: 'audio-call',
      label: 'Audio Call',
      action: () => onStartCall('voice'),
    },
    {
      id: 'video-call',
      label: 'Video Call',
      action: () => onStartCall('video'),
    },
  ];

  return (
    <div className="hidden sm:flex flex-wrap items-center justify-center gap-2 mb-4">
      <div className="flex flex-wrap items-center justify-center gap-1 bg-white/90 backdrop-blur px-1.5 py-1.5 rounded-xl border border-[#D8D0C6] text-[12px] font-semibold shadow-sm">
        {items.map((item) => {
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() =>
                item.action ? item.action() : onSelectScreen(item.id)
              }
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                active
                  ? 'bg-[#261E19] text-white'
                  : 'text-[#6A5F56] hover:bg-[#ECE6DF]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Online / Offline Preview Toggle */}
      <div className="flex items-center gap-1 bg-white/90 backdrop-blur p-1 rounded-xl border border-[#D8D0C6] text-[12px] font-semibold shadow-sm">
        <button
          type="button"
          onClick={() => onToggleStudentOnline(true)}
          className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            isStudentOnline
              ? 'bg-[#E7F5EC] text-[#236B3B]'
              : 'text-[#6A5F56] hover:bg-[#F5F5F5]'
          }`}
        >
          Online
        </button>
        <button
          type="button"
          onClick={() => onToggleStudentOnline(false)}
          className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            !isStudentOnline
              ? 'bg-[#FDECEC] text-[#B3261E]'
              : 'text-[#6A5F56] hover:bg-[#F5F5F5]'
          }`}
        >
          Offline
        </button>
      </div>
    </div>
  );
}
