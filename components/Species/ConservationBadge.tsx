import React from 'react';
import { ConservationStatus } from '../../types';
import { getConservationColor, getConservationLabel } from '../../utils/speciesLogic';

interface Props {
  status: ConservationStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const ConservationBadge: React.FC<Props> = ({ status, size = 'md', showLabel = false }) => {
  const color = getConservationColor(status);
  const label = getConservationLabel(status);
  
  const sizeClasses = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm'
  };

  return (
    <div className={`flex items-center ${showLabel ? 'gap-2' : ''}`} title={label}>
      <div 
        className={`
          ${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-black shadow-lg
          border-2 border-white/10
        `}
        style={{ 
          backgroundColor: color,
          boxShadow: `0 0 10px ${color}40` 
        }}
      >
        {status}
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">
          {label}
        </span>
      )}
    </div>
  );
};

export default ConservationBadge;
