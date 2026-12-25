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
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: video ? { facingMode } : false,
    });
    return { stream, error: null };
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
