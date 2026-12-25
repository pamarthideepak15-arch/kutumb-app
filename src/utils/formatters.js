/**
 * Format elapsed seconds into MM:SS.
 * @param {number} seconds
 * @returns {string}
 */
export function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Format elapsed seconds into M:SS for call history duration display.
 * @param {number} seconds
 * @returns {string}
 */
export function formatCallDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Format current time as e.g. "4:15 PM".
 * @param {Date} date
 * @returns {string}
 */
export function formatCurrentTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Group call log entries by their dateGroup label.
 * @param {Array} logs
 * @returns {Record<string, Array>}
 */
export function groupLogsByDate(logs) {
  return logs.reduce((acc, log) => {
    if (!acc[log.dateGroup]) acc[log.dateGroup] = [];
    acc[log.dateGroup].push(log);
    return acc;
  }, {});
}
