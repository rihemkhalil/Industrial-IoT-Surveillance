
import React from 'react';
import { cn } from '@/lib/utils';

interface GaugeMeterProps {
  value: number;
  max: number;
  type: string;
  color: string;
}

const GaugeMeter: React.FC<GaugeMeterProps> = ({ value, max, type, color }) => {
  // Calculate percentage (capped at 100%)
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className="w-full">
      <div className="relative h-3 w-full bg-gray-200 rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-1000", color)}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-xs mt-1 text-gray-500">
        <span>0</span>
        <span>{max/2}</span>
        <span>{max} {type === 'lpg' || type === 'co' || type === 'smoke' ? 'ppm' : ''}</span>
      </div>
    </div>
  );
};

export default GaugeMeter;
