import React, { useState, useRef, useCallback } from 'react';
import { Check, Loader2, Users } from 'lucide-react';
import type { JoinState } from '../types';

interface JoinButtonProps {
  gameId: string;
  urgency: 'urgent' | 'warning' | 'normal';
  isFull: boolean;
  isJoined: boolean;
  onJoin: (gameId: string) => Promise<boolean>;
  onSuccess: () => void;
  compact?: boolean;
}

export const JoinButton: React.FC<JoinButtonProps> = ({
  gameId,
  urgency,
  isFull,
  isJoined,
  onJoin,
  onSuccess,
  compact = false,
}) => {
  const [state, setState] = useState<JoinState>(
    isJoined ? 'joined' : isFull ? 'full' : 'idle'
  );
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = useCallback(async () => {
    if (state !== 'idle') return;
    // Ripple
    const btn = btnRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const rip = document.createElement('span');
      rip.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      rip.style.cssText = `width:${size}px;height:${size}px;left:${rect.width / 2 - size / 2}px;top:${rect.height / 2 - size / 2}px`;
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 700);
    }

    setState('joining');
    try {
      const ok = await onJoin(gameId);
      if (ok) {
        setState('joined');
        onSuccess();
      } else {
        setState('idle');
      }
    } catch {
      setState('idle');
    }
  }, [state, gameId, onJoin, onSuccess]);

  const h = compact ? 'h-9 text-sm px-4' : 'h-11 text-sm px-5';

  if (state === 'joined') {
    return (
      <button
        className={`${h} inline-flex items-center gap-1.5 font-semibold rounded-2xl cursor-default select-none transition-all`}
        style={{
          background: 'rgba(16,185,129,0.18)',
          color: '#6EE7B7',
          border: '1px solid rgba(16,185,129,0.3)',
        }}
        disabled
      >
        <Check size={14} strokeWidth={2.5} />
        You&apos;re In!
      </button>
    );
  }

  if (state === 'full' || isFull) {
    return (
      <button
        className={`${h} inline-flex items-center gap-1.5 font-semibold rounded-2xl cursor-not-allowed select-none`}
        style={{
          background: 'rgba(255,255,255,0.05)',
          color: '#475569',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
        disabled
      >
        <Users size={14} />
        Full
      </button>
    );
  }

  if (state === 'joining') {
    return (
      <button
        className={`${h} inline-flex items-center gap-1.5 font-semibold rounded-2xl cursor-wait select-none opacity-80`}
        style={urgency === 'urgent'
          ? { background: 'linear-gradient(135deg,#DC2626,#EF4444)', color: '#fff' }
          : { background: 'linear-gradient(135deg,#6366F1,#818CF8)', color: '#fff' }}
        disabled
      >
        <Loader2 size={14} className="animate-spin" />
        Joining…
      </button>
    );
  }

  // idle
  const style =
    urgency === 'urgent'
      ? { background: 'linear-gradient(135deg,#DC2626,#EF4444)', boxShadow: '0 4px 16px rgba(239,68,68,0.4)', color: '#fff' }
      : urgency === 'warning'
      ? { background: 'linear-gradient(135deg,#D97706,#F59E0B)', boxShadow: '0 4px 16px rgba(245,158,11,0.35)', color: '#fff' }
      : { background: 'linear-gradient(135deg,#6366F1,#818CF8)', boxShadow: '0 4px 16px rgba(99,102,241,0.35)', color: '#fff' };

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className={`${h} relative overflow-hidden inline-flex items-center gap-1.5 font-semibold rounded-2xl cursor-pointer select-none
        active:scale-95 transition-all duration-150`}
      style={style}
    >
      Join
    </button>
  );
};
