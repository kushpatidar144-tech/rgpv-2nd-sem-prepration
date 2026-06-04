import React from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showLabel?: boolean;
}

export const ProgressRing: React.FC<Props> = ({ progress, size = 'md', color = '#3b82f6', showLabel = true }) => {
  const sizes = { sm: 48, md: 72, lg: 96 };
  const strokes = { sm: 4, md: 6, lg: 8 };
  const dim = sizes[size];
  const stroke = strokes[size];
  const r = (dim - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={dim} height={dim} className="-rotate-90">
        <circle cx={dim / 2} cy={dim / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
        <circle
          cx={dim / 2} cy={dim / 2} r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {showLabel && (
        <span className="absolute font-bold text-sm" style={{ color }}>
          {progress}%
        </span>
      )}
    </div>
  );
};

interface BarProps {
  progress: number;
  color?: string;
  height?: string;
  animated?: boolean;
}

export const ProgressBar: React.FC<BarProps> = ({ progress, color = '#3b82f6', height = 'h-2', animated = true }) => {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  return (
    <div className={`w-full ${height} rounded-full ${isDark ? 'bg-white/10' : 'bg-gray-200'} overflow-hidden`}>
      <div
        className={`${height} rounded-full ${animated ? 'transition-all duration-700 ease-out' : ''}`}
        style={{ width: `${progress}%`, backgroundColor: color }}
      />
    </div>
  );
};
