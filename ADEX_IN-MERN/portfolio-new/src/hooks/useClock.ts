import { useEffect, useState } from 'react';

/** Live HH:MM in India Standard Time. Updates once a minute. */
export function useClock() {
  const read = () =>
    new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(new Date());

  const [time, setTime] = useState(read);

  useEffect(() => {
    const id = window.setInterval(() => setTime(read()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
