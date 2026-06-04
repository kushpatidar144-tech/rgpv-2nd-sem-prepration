import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  targetDate: Date;
}

export const ExamCountdown: React.FC<Props> = ({ targetDate }) => {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-2">
      {units.map(u => (
        <div key={u.label} className="text-center">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${isDark ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-800'}`}>
            {String(u.value).padStart(2, '0')}
          </div>
          <p className="text-xs text-gray-400 mt-1">{u.label}</p>
        </div>
      ))}
    </div>
  );
};
