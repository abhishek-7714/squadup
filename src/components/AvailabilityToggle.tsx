import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

interface AvailabilityToggleProps {
  isAvailable: boolean;
  onChange: (val: boolean) => void;
}

export const AvailabilityToggle: React.FC<AvailabilityToggleProps> = ({
  isAvailable,
  onChange,
}) => {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (!isAvailable) { setCountdown(null); return; }
    // Available for 30 mins
    const end = Date.now() + 30 * 60_000;
    const tick = () => {
      const rem = Math.max(0, Math.ceil((end - Date.now()) / 60_000));
      setCountdown(rem);
      if (rem <= 0) onChange(false);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [isAvailable]);

  return (
    <button
      onClick={() => onChange(!isAvailable)}
      className="flex items-center gap-2 rounded-2xl px-3 py-2 transition-all duration-200 active:scale-95 cursor-pointer select-none"
      style={
        isAvailable
          ? {
              background: 'rgba(16,185,129,0.15)',
              border: '1px solid rgba(16,185,129,0.35)',
              boxShadow: '0 0 16px rgba(16,185,129,0.15)',
            }
          : {
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
            }
      }
    >
      {/* Animated dot */}
      <div className="relative w-2 h-2 flex-shrink-0">
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: isAvailable ? '#10B981' : '#475569' }}
        />
        {isAvailable && (
          <div
            className="absolute inset-0 rounded-full available-dot"
            style={{ background: '#10B981', opacity: 0.4 }}
          />
        )}
      </div>

      <Zap
        size={13}
        fill={isAvailable ? '#10B981' : 'none'}
        stroke={isAvailable ? '#10B981' : '#64748B'}
        strokeWidth={2}
      />

      <span
        className="text-xs font-semibold whitespace-nowrap"
        style={{ color: isAvailable ? '#6EE7B7' : '#64748B' }}
      >
        {isAvailable
          ? countdown !== null
            ? `Available · ${countdown}m left`
            : 'Available Now'
          : 'Available?'}
      </span>
    </button>
  );
};
