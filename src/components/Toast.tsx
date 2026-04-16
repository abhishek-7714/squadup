import React, { useEffect } from 'react';
import { X, Zap, CheckCircle2, Bell, Clock } from 'lucide-react';
import type { Notification } from '../types';

interface ToastProps {
  notification: Notification;
  onDismiss: () => void;
}

const ICONS = {
  urgent: <Zap size={16} fill="#EF4444" stroke="#EF4444" />,
  join: <CheckCircle2 size={16} color="#10B981" />,
  created: <Bell size={16} color="#818CF8" />,
  starting: <Clock size={16} color="#F59E0B" />,
};

const COLORS = {
  urgent: { border: 'rgba(239,68,68,0.3)', bg: 'rgba(239,68,68,0.08)', text: '#FCA5A5' },
  join: { border: 'rgba(16,185,129,0.3)', bg: 'rgba(16,185,129,0.08)', text: '#6EE7B7' },
  created: { border: 'rgba(129,140,248,0.3)', bg: 'rgba(129,140,248,0.08)', text: '#A5B4FC' },
  starting: { border: 'rgba(245,158,11,0.3)', bg: 'rgba(245,158,11,0.08)', text: '#FCD34D' },
};

export const Toast: React.FC<ToastProps> = ({ notification, onDismiss }) => {
  const colors = COLORS[notification.type];

  useEffect(() => {
    const t = setTimeout(onDismiss, 4500);
    return () => clearTimeout(t);
  }, [notification.id]);

  return (
    <div
      className="toast pt-safe"
      style={{ top: '12px' }}
    >
      <div
        className="rounded-2xl flex items-center gap-3 px-4 py-3"
        style={{
          background: `rgba(13,13,28,0.97)`,
          border: `1px solid ${colors.border}`,
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}
      >
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: colors.bg }}
        >
          {ICONS[notification.type]}
        </div>
        <p className="text-sm font-medium flex-1 leading-snug" style={{ color: '#E2E8F0' }}>
          {notification.message}
        </p>
        <button
          onClick={onDismiss}
          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer active:scale-90 transition-all"
          style={{ background: 'rgba(255,255,255,0.07)' }}
        >
          <X size={11} color="#64748B" />
        </button>
      </div>
    </div>
  );
};
