import React from 'react';

interface SlotIndicatorProps {
  total: number;
  filled: number;
  color: string;
  size?: 'sm' | 'md';
  animateLatest?: boolean;
}

export const SlotIndicator: React.FC<SlotIndicatorProps> = ({
  total,
  filled,
  color,
  size = 'sm',
  animateLatest = false,
}) => {
  const dim = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const dots = Math.min(total, 8); // cap display at 8

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: dots }).map((_, i) => {
        const isFilled = i < filled;
        const isNew = animateLatest && isFilled && i === filled - 1;
        return (
          <div
            key={i}
            className={`${dim} rounded-full border-2 transition-all duration-300 ${isNew ? 'slot-new' : ''}`}
            style={
              isFilled
                ? {
                    background: color,
                    borderColor: color,
                    boxShadow: `0 0 6px ${color}55`,
                  }
                : {
                    background: 'transparent',
                    borderColor: 'rgba(255,255,255,0.15)',
                  }
            }
          />
        );
      })}
      {total > 8 && (
        <span className="text-xs text-slate-500 font-medium">+{total - 8}</span>
      )}
    </div>
  );
};
