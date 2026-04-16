import React from 'react';
import { X, Zap, CheckCircle2, Bell, Clock } from 'lucide-react';
import type { Notification } from '../types';
import { relativeTime } from '../lib/time';

interface NotificationsSheetProps {
  notifications: Notification[];
  onClose: () => void;
}

const ICONS = {
  urgent: <Zap size={15} fill="#EF4444" stroke="#EF4444" />,
  join: <CheckCircle2 size={15} color="#10B981" />,
  created: <Bell size={15} color="#818CF8" />,
  starting: <Clock size={15} color="#F59E0B" />,
};
const COLORS = {
  urgent: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.2)', dot: '#EF4444' },
  join: { bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.18)', dot: '#10B981' },
  created: { bg: 'rgba(129,140,248,0.10)', border: 'rgba(129,140,248,0.18)', dot: '#818CF8' },
  starting: { bg: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.18)', dot: '#F59E0B' },
};

export const NotificationsSheet: React.FC<NotificationsSheetProps> = ({
  notifications,
  onClose,
}) => {
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="bottom-sheet">
        <div className="drag-handle" />
        <div className="flex items-center justify-between px-5 pb-4">
          <div>
            <h2 className="text-white font-bold text-lg">Notifications</h2>
            <p className="text-slate-500 text-xs">{notifications.filter(n => !n.read).length} unread</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer active:scale-90"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            <X size={16} color="#64748B" />
          </button>
        </div>

        <div className="px-4 pb-6 space-y-2 max-h-[60dvh] overflow-y-auto">
          {notifications.length === 0 && (
            <div className="flex flex-col items-center py-10 gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <Bell size={20} color="#334155" />
              </div>
              <p className="text-slate-600 text-sm">No notifications yet</p>
            </div>
          )}
          {notifications.map((n) => {
            const colors = COLORS[n.type];
            return (
              <div
                key={n.id}
                className="rounded-2xl p-3 flex items-start gap-3 transition-all"
                style={{
                  background: n.read ? 'rgba(255,255,255,0.03)' : colors.bg,
                  border: `1px solid ${n.read ? 'rgba(255,255,255,0.06)' : colors.border}`,
                }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: n.read ? 'rgba(255,255,255,0.05)' : colors.bg }}
                >
                  {ICONS[n.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug" style={{ color: n.read ? '#64748B' : '#E2E8F0' }}>
                    {n.message}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">{relativeTime(n.at)}</p>
                </div>
                {!n.read && (
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: colors.dot }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
