
export const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};


export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ч`);
  }
  if (minutes > 0) {
    parts.push(`${minutes} м`);
  }
  if (secs > 0 || parts.length === 0) {
    parts.push(`${secs} с`);
  }

  return parts.join(' ');
};

export const formatDurationShort = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ч`);
  }
  if (minutes > 0 || hours === 0) {
    parts.push(`${minutes} м`);
  }

  return parts.join(' ');
};

export const formatTimeRange = (startTime: Date, endTime: Date, duration: number): string => {
  const start = formatTime(startTime);
  const end = formatTime(endTime);
  const durationStr = formatDurationShort(duration);

  return `${start} - ${end} • ${durationStr}`;
};
