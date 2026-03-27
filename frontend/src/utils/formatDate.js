/**
 * Format a date string or Date object to a readable format.
 * e.g. "27 Mar 2026"
 */
export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Format a timestamp to time only.
 * e.g. "09:32 AM"
 */
export const formatTime = (timestamp) => {
  if (!timestamp) return '—';
  return new Date(timestamp).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Calculate hours between two timestamps, returns string like "7h 30m"
 */
export const calcDuration = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return '—';
  const diffMs = new Date(checkOut) - new Date(checkIn);
  if (diffMs <= 0) return '—';
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${mins}m`;
};
