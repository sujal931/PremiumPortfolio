'use client';

import { useEffect, useState } from 'react';

/* Live clock for Kathmandu (UTC+5:45). Empty on the server to avoid hydration mismatch. */
export function useLocalTime(timeZone = 'Asia/Kathmandu') {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return time;
}
