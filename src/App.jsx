import React, { useState, useCallback, useEffect } from 'react';
import { COLORS } from './constants/theme';
import { INITIAL_CALL_LOGS, PARENT_PROFILE } from './data/mockData';
import { useCallSession } from './hooks/useCallSession';
import { useToast } from './hooks/useToast';
import {
  loadAuthSession,
  saveAuthSession,
  loadCallLogs,
  saveCallLogs,
  loadRingBannerDismissed,
  saveRingBannerDismissed,
} from './services/storageService';
import DesktopScreenSwitcher from './components/common/DesktopScreenSwitcher';
import StatusBar from './components/common/StatusBar';
import Toast from './components/common/Toast';
import MinimizedCallBar from './components/common/MinimizedCallBar';
import LogoutConfirmModal from './components/common/LogoutConfirmModal';
import LoginScreen from './components/screens/LoginScreen';
import OtpScreen from './components/screens/OtpScreen';
import HomeScreen from './components/screens/HomeScreen';
import HistoryScreen from './components/screens/HistoryScreen';
import AudioCallScreen from './components/screens/AudioCallScreen';
import VideoCallScreen from './components/screens/VideoCallScreen';
import IncomingCallScreen from './components/screens/IncomingCallScreen';

export default function App() {
  const savedAuth = loadAuthSession();

  const [screen, setScreen] = useState(
    savedAuth?.isAuthenticated ? 'home' : 'login'
  );
  const [phone, setPhone] = useState(
    savedAuth?.phone || PARENT_PROFILE.defaultPhone
  );
  const [showRingBanner, setShowRingBanner] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isStudentOnline, setIsStudentOnline] = useState(true);
  const [callLogs, setCallLogs] = useState(() =>
    loadCallLogs(INITIAL_CALL_LOGS)
  );

  const { toast, showToast } = useToast();

  useEffect(() => {
    saveCallLogs(callLogs);
  }, [callLogs]);

  const handleAddCallLog = useCallback((entry) => {
    setCallLogs((prev) => [entry, ...prev]);
  }, []);

  const call = useCallSession({
    setScreen,
    onAddCallLog: handleAddCallLog,
    showToast,
  });

  const [isNativePip, setIsNativePip] = useState(false);

  useEffect(() => {
    window.KutumbNative?.setCallActive?.(call.callState !== 'idle');
  }, [call.callState]);

  useEffect(() => {
    const onPipChange = (e) => setIsNativePip(Boolean(e.detail));
    window.addEventListener('kutumb-pip-change', onPipChange);
    return () => window.removeEventListener('kutumb-pip-change', onPipChange);
  }, []);

  const handleLoginSuccess = () => {
    saveAuthSession({ isAuthenticated: true, phone });
    setScreen('home');
    showToast(`Signed in as ${PARENT_PROFILE.name}`);
  };

  const handleRequestLogout = () => {
    setShowLogoutConfirm(true);
  };

  const handleConfirmLogout = () => {
    call.terminateCallOnLogout();
    setShowLogoutConfirm(false);
    saveAuthSession(null);
    setScreen('login');
  };

  const handleDismissRingBanner = () => {
    setShowRingBanner(false);
    saveRingBannerDismissed(true);
  };

  const handleAllowRingBanner = () => {
    setShowRingBanner(false);
    saveRingBannerDismissed(true);
    showToast('Incoming ringtone enabled');
  };

  const isDarkOverlay =
    screen === 'audio-call' ||
    screen === 'video-call' ||
    screen === 'incoming-call';

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-6"
      style={{
        fontFamily:
          "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        backgroundColor: '#FFFFFF',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <DesktopScreenSwitcher
        currentScreen={screen}
        isStudentOnline={isStudentOnline}
        onToggleStudentOnline={setIsStudentOnline}
        onSelectScreen={setScreen}
        onStartCall={(type) => call.startCall(type, screen)}
        onSimulateIncoming={(type) => call.simulateIncomingCall(type, screen)}
      />

      {/* Mobile Device Viewport */}
      <div
        className="relative w-full sm:w-[390px] h-[100dvh] sm:h-[820px] sm:rounded-[34px] sm:border-[8px] sm:border-[#201915] overflow-hidden flex flex-col sm:shadow-2xl"
        style={{
          backgroundColor: isDarkOverlay ? COLORS.callCanvas : '#FFFFFF',
        }}
      >
        <Toast message={toast} />

        <LogoutConfirmModal
          open={showLogoutConfirm}
          onCancel={() => setShowLogoutConfirm(false)}
          onConfirm={handleConfirmLogout}
        />

        <MinimizedCallBar
          visible={call.isPipMinimized && call.callState !== 'idle'}
          callType={call.callType}
          callState={call.callState}
          callSeconds={call.callSeconds}
          localStream={call.localStream}
          isCameraOff={call.isCameraOff}
          isFrontCamera={call.isFrontCamera}
          onRestore={call.restoreCall}
          onEndCall={call.endCall}
        />

        <StatusBar
          isDarkOverlay={isDarkOverlay}
          patterned={screen === 'home' || screen === 'history'}
        />

        {screen === 'login' && (
          <LoginScreen
            phone={phone}
            onPhoneChange={setPhone}
            onContinue={() => setScreen('otp')}
          />
        )}

        {screen === 'otp' && (
          <OtpScreen
            phone={phone}
            onBack={() => setScreen('login')}
            onVerifySuccess={handleLoginSuccess}
            showToast={showToast}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            callLogs={callLogs}
            isStudentOnline={isStudentOnline}
            showRingBanner={showRingBanner}
            onDismissRingBanner={handleDismissRingBanner}
            onAllowRingBanner={handleAllowRingBanner}
            onStartCall={(type) => call.startCall(type, screen)}
            onOfflineAttempt={() =>
              showToast('Student is offline during closed hours')
            }
            onSimulateIncoming={(type) =>
              call.simulateIncomingCall(type, screen)
            }
            onNavigate={setScreen}
            onLogout={handleRequestLogout}
          />
        )}

        {screen === 'history' && (
          <HistoryScreen
            callLogs={callLogs}
            isStudentOnline={isStudentOnline}
            onStartCall={(type) => call.startCall(type, screen)}
            onOfflineAttempt={() =>
              showToast('Student is offline during closed hours')
            }
            onNavigate={setScreen}
            onLogout={handleRequestLogout}
          />
        )}

        {screen === 'incoming-call' && (
          <IncomingCallScreen
            callType={call.callType}
            onAccept={call.acceptIncomingCall}
            onDecline={call.declineIncomingCall}
          />
        )}

        {screen === 'audio-call' && (
          <AudioCallScreen
            callState={call.callState}
            callSeconds={call.callSeconds}
            isMuted={call.isMuted}
            isSpeaker={call.isSpeaker}
            onToggleMute={call.toggleMute}
            onToggleSpeaker={call.toggleSpeaker}
            onSwitchToVideo={call.switchToVideo}
            onMinimize={call.minimizeCall}
            onEndCall={call.endCall}
            isNativePip={isNativePip}
          />
        )}

        {screen === 'video-call' && (
          <VideoCallScreen
            callState={call.callState}
            callSeconds={call.callSeconds}
            isMuted={call.isMuted}
            isSpeaker={call.isSpeaker}
            isCameraOff={call.isCameraOff}
            isFrontCamera={call.isFrontCamera}
            localStream={call.localStream}
            onToggleMute={call.toggleMute}
            onToggleSpeaker={call.toggleSpeaker}
            onToggleCamera={call.toggleCamera}
            onFlipCamera={call.flipCamera}
            onSwitchToVoice={call.switchToVoice}
            onMinimize={call.minimizeCall}
            onEndCall={call.endCall}
            isNativePip={isNativePip}
          />
        )}
      </div>
    </div>
  );
}
