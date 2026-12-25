/**
 * Manages real device microphone and camera streams via WebRTC MediaDevices API
 * with graceful fallback when permissions or hardware are unavailable.
 */
export async function acquireMediaStream({ video = false, facingMode = 'user' }) {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {
    return { stream: null, error: 'Media devices unavailable' };
  }

  try {
    if (!video) {
      const audioStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false,
      });
      return { stream: audioStream, error: null };
    }

    // Try exact facingMode first so Android switches between front ('user') and rear ('environment') hardware cameras
    try {
      const exactStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { facingMode: { exact: facingMode } },
      });
      return { stream: exactStream, error: null };
    } catch {
      // Fallback: match by device label if exact facingMode is unsupported
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter((d) => d.kind === 'videoinput');
        const wantRear = facingMode === 'environment';
        const matched = cameras.find((d) => {
          const label = (d.label || '').toLowerCase();
          return wantRear
            ? label.includes('back') || label.includes('rear') || label.includes('environment')
            : label.includes('front') || label.includes('user');
        });
        const videoConstraint = matched
          ? { deviceId: { exact: matched.deviceId } }
          : { facingMode };
        const fallbackStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: videoConstraint,
        });
        return { stream: fallbackStream, error: null };
      } catch {
        const anyVideo = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: true,
        });
        return { stream: anyVideo, error: null };
      }
    }
  } catch (err) {
    // If video failed (e.g. no webcam), try audio-only
    if (video) {
      try {
        const audioOnly = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });
        return { stream: audioOnly, error: 'Camera unavailable' };
      } catch {
        return { stream: null, error: err?.message || 'Permission denied' };
      }
    }
    return { stream: null, error: err?.message || 'Permission denied' };
  }
}

export function stopMediaStream(stream) {
  if (!stream) return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      // ignore
    }
  });
}

export function setAudioTrackEnabled(stream, enabled) {
  if (!stream) return;
  stream.getAudioTracks().forEach((track) => {
    track.enabled = enabled;
  });
}

export function setVideoTrackEnabled(stream, enabled) {
  if (!stream) return;
  stream.getVideoTracks().forEach((track) => {
    track.enabled = enabled;
  });
}
