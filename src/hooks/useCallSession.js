import { useState, useEffect, useCallback, useRef } from 'react';
import { formatCallDuration, formatCurrentTime } from '../utils/formatters';
import { STUDENT_PROFILE } from '../data/mockData';
import {
  acquireMediaStream,
  stopMediaStream,
  setAudioTrackEnabled,
  setVideoTrackEnabled,
} from '../services/mediaService';
import { soundService } from '../services/soundService';

/**
 * Manages active audio/video call state, real media streams, audio tones,
 * bidirectional audio<->video switching, incoming calls, and call history logging.
 */
export function useCallSession({ setScreen, onAddCallLog, showToast }) {
  const [callState, setCallState] = useState('idle'); // 'idle' | 'calling' | 'incoming' | 'connected'
  const [callDirection, setCallDirection] = useState('outgoing'); // 'outgoing' | 'incoming'
  const [callType, setCallType] = useState('voice'); // 'voice' | 'video'
  const [callSeconds, setCallSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [isPipMinimized, setIsPipMinimized] = useState(false);
  const [previousTab, setPreviousTab] = useState('home');
  const [localStream, setLocalStream] = useState(null);
  const streamRef = useRef(null);

  const attachStream = useCallback((stream) => {
    if (streamRef.current && streamRef.current !== stream) {
      stopMediaStream(streamRef.current);
    }
    streamRef.current = stream;
    setLocalStream(stream);
  }, []);

  const clearStream = useCallback(() => {
    if (streamRef.current) {
      stopMediaStream(streamRef.current);
      streamRef.current = null;
    }
    setLocalStream(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      soundService.stop();
      if (streamRef.current) stopMediaStream(streamRef.current);
    };
  }, []);

  // Outgoing call connection timer & connected duration timer
  useEffect(() => {
    let connectTimeout;
    let tickInterval;

    if (callState === 'calling') {
      soundService.startRingback();
      connectTimeout = setTimeout(() => {
        soundService.playConnected();
        setCallState('connected');
        setCallSeconds(0);
      }, 2200);
    } else if (callState === 'incoming') {
      soundService.startIncomingRing();
    } else if (callState === 'connected') {
      tickInterval = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    } else {
      soundService.stop();
    }

    return () => {
      clearTimeout(connectTimeout);
      clearInterval(tickInterval);
    };
  }, [callState]);

  const startCall = useCallback(
    async (type, currentScreen) => {
      // If a call is already active/minimized, restore it instead of starting a new call
      if (callState !== 'idle') {
        setIsPipMinimized(false);
        if (callState === 'incoming') {
          setScreen('incoming-call');
        } else {
          setScreen(callType === 'video' ? 'video-call' : 'audio-call');
        }
        showToast('Returned to ongoing call');
        return;
      }

      setCallDirection('outgoing');
      setCallType(type);
      setCallState('calling');
      setCallSeconds(0);
      setIsMuted(false);
      setIsCameraOff(false);
      setIsFrontCamera(true);
      setIsSpeaker(type === 'video');
      setIsPipMinimized(false);
      setPreviousTab(currentScreen === 'history' ? 'history' : 'home');
      setScreen(type === 'video' ? 'video-call' : 'audio-call');

      const { stream, error } = await acquireMediaStream({
        video: type === 'video',
        facingMode: 'user',
      });
      if (stream) {
        attachStream(stream);
      }
      if (error && type === 'video') {
        showToast(error);
      }
    },
    [attachStream, callState, callType, setScreen, showToast]
  );

  const simulateIncomingCall = useCallback(
    (type, currentScreen) => {
      setCallDirection('incoming');
      setCallType(type);
      setCallState('incoming');
      setCallSeconds(0);
      setIsMuted(false);
      setIsCameraOff(false);
      setIsFrontCamera(true);
      setIsSpeaker(type === 'video');
      setIsPipMinimized(false);
      setPreviousTab(currentScreen === 'history' ? 'history' : 'home');
      setScreen('incoming-call');
    },
    [setScreen]
  );

  const acceptIncomingCall = useCallback(async () => {
    soundService.playConnected();
    setCallState('connected');
    setCallSeconds(0);
    setScreen(callType === 'video' ? 'video-call' : 'audio-call');

    const { stream, error } = await acquireMediaStream({
      video: callType === 'video',
      facingMode: 'user',
    });
    if (stream) {
      attachStream(stream);
    }
    if (error && callType === 'video') {
      showToast(error);
    }
  }, [attachStream, callType, setScreen]);

  const declineIncomingCall = useCallback(() => {
    soundService.playEnded();
    clearStream();

    if (onAddCallLog) {
      onAddCallLog({
        id: String(Date.now()),
        name: STUDENT_PROFILE.name,
        direction: 'incoming',
        type: callType,
        status: 'cancelled',
        time: formatCurrentTime(),
        dateGroup: 'Today',
        duration: null,
      });
    }

    setCallState('idle');
    setIsPipMinimized(false);
    setCallSeconds(0);
    setScreen(previousTab);
    showToast('Call declined');
  }, [callType, clearStream, onAddCallLog, previousTab, setScreen, showToast]);

  const endCall = useCallback(() => {
    soundService.playEnded();
    clearStream();

    if (callState !== 'idle' && onAddCallLog) {
      const wasConnected = callState === 'connected';
      onAddCallLog({
        id: String(Date.now()),
        name: STUDENT_PROFILE.name,
        direction: callDirection,
        type: callType,
        status: wasConnected ? 'completed' : 'cancelled',
        time: formatCurrentTime(),
        dateGroup: 'Today',
        duration: wasConnected ? formatCallDuration(callSeconds) : null,
      });
    }

    setCallState('idle');
    setIsPipMinimized(false);
    setCallSeconds(0);
    setScreen(previousTab);
    showToast('Call ended');
  }, [
    callDirection,
    callSeconds,
    callState,
    callType,
    clearStream,
    onAddCallLog,
    previousTab,
    setScreen,
    showToast,
  ]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setAudioTrackEnabled(streamRef.current, !next);
      return next;
    });
  }, []);

  const toggleSpeaker = useCallback(() => {
    setIsSpeaker((prev) => {
      const next = !prev;
      showToast(next ? 'Speaker on' : 'Earpiece mode');
      return next;
    });
  }, [showToast]);

  const toggleCamera = useCallback(() => {
    setIsCameraOff((prev) => {
      const next = !prev;
      setVideoTrackEnabled(streamRef.current, !next);
      return next;
    });
  }, []);

  const switchToVideo = useCallback(async () => {
    setCallType('video');
    setIsCameraOff(false);
    setIsSpeaker(true);
    setScreen('video-call');
    showToast('Switched to video call');

    const { stream, error } = await acquireMediaStream({
      video: true,
      facingMode: isFrontCamera ? 'user' : 'environment',
    });
    if (stream) {
      setAudioTrackEnabled(stream, !isMuted);
      attachStream(stream);
    }
    if (error) {
      showToast(error);
    }
  }, [attachStream, isFrontCamera, isMuted, setScreen, showToast]);

  const switchToVoice = useCallback(() => {
    setCallType('voice');
    setIsCameraOff(true);
    setVideoTrackEnabled(streamRef.current, false);
    setScreen('audio-call');
    showToast('Switched to voice call');
  }, [setScreen, showToast]);

  const flipCamera = useCallback(async () => {
    const nextFront = !isFrontCamera;
    setIsFrontCamera(nextFront);
    showToast(nextFront ? 'Front camera' : 'Rear camera');

    if (callType === 'video' && !isCameraOff) {
      // Stop active camera track first so Android WebView releases the hardware camera
      if (streamRef.current) {
        stopMediaStream(streamRef.current);
        streamRef.current = null;
      }
      const { stream } = await acquireMediaStream({
        video: true,
        facingMode: nextFront ? 'user' : 'environment',
      });
      if (stream) {
        setAudioTrackEnabled(stream, !isMuted);
        attachStream(stream);
      }
    }
  }, [attachStream, callType, isCameraOff, isFrontCamera, isMuted, showToast]);

  const minimizeCall = useCallback(() => {
    setIsPipMinimized(true);
    setScreen(previousTab);
  }, [previousTab, setScreen]);

  const restoreCall = useCallback(() => {
    setIsPipMinimized(false);
    if (callState === 'incoming') {
      setScreen('incoming-call');
    } else {
      setScreen(callType === 'video' ? 'video-call' : 'audio-call');
    }
  }, [callState, callType, setScreen]);

  const terminateCallOnLogout = useCallback(() => {
    soundService.stop();
    clearStream();
    setCallState('idle');
    setIsPipMinimized(false);
    setCallSeconds(0);
  }, [clearStream]);

  return {
    callState,
    callDirection,
    callType,
    callSeconds,
    isMuted,
    isSpeaker,
    isCameraOff,
    isFrontCamera,
    isPipMinimized,
    localStream,
    startCall,
    simulateIncomingCall,
    acceptIncomingCall,
    declineIncomingCall,
    endCall,
    toggleMute,
    toggleSpeaker,
    toggleCamera,
    switchToVideo,
    switchToVoice,
    flipCamera,
    minimizeCall,
    restoreCall,
    terminateCallOnLogout,
  };
}
