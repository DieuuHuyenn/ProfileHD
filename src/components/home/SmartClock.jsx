import { useEffect, useState } from 'react';
import GlassCard from '../common/GlassCard';

function getClockSnapshot() {
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;
  const date = now.toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return { time, date };
}

export default function SmartClock() {
  const [clock, setClock] = useState(getClockSnapshot);

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(getClockSnapshot());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <GlassCard className="smart-clock">
      <div className="clock-time">{clock.time}</div>
      <div className="clock-date">{clock.date}</div>
      <div className="clock-weather">
        <i className="fas fa-cloud-sun" /> 26°C - TP.HCM
      </div>
    </GlassCard>
  );
}
