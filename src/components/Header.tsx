import React from 'react';
import { Bell } from 'lucide-react';
import type { User } from '../types';
import { AvailabilityToggle } from './AvailabilityToggle';

interface HeaderProps {
  user: User;
  unreadCount: number;
  onToggleAvailability: (val: boolean) => void;
  onNotificationsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  unreadCount,
  onToggleAvailability,
  onNotificationsClick,
}) => {
  return (
    <header
      className="flex items-center justify-between px-4 pt-4 pb-3"
      style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(7,7,17,0.92)', backdropFilter: 'blur(16px)' }}
    >
      {/* Left: Avatar + greeting */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#6366F1,#818CF8)' }}
        >
          {user.avatar_initials}
        </div>
        <div>
          <p className="text-[11px] text-slate-500 leading-none">Hey,</p>
          <p className="text-sm font-semibold text-white leading-tight">
            {user.name.split(' ')[0]}
          </p>
        </div>
      </div>

      {/* Right: Availability + Notifications */}
      <div className="flex items-center gap-2">
        <AvailabilityToggle isAvailable={user.is_available} onChange={onToggleAvailability} />

        <button
          onClick={onNotificationsClick}
          className="relative w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer active:scale-90 transition-all"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)' }}
        >
          <Bell size={16} color="#94A3B8" />
          {unreadCount > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ background: '#EF4444', boxShadow: '0 0 8px rgba(239,68,68,0.5)' }}
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
