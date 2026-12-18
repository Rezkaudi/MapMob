const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

/** 84 → "01:24", 3725 → "1:02:05"; zero or missing reads as unknown. */
export function formatClockDuration(totalSeconds: number | null | undefined): string {
  if (!totalSeconds) {
    return '';
  }
  const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const seconds = Math.floor(totalSeconds % SECONDS_PER_MINUTE);
  const minutesAndSeconds = `${padTwo(minutes)}:${padTwo(seconds)}`;
  return hours > 0 ? `${hours}:${minutesAndSeconds}` : minutesAndSeconds;
}
