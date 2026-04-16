import React from 'react';
import { LayoutGrid, Search, User } from 'lucide-react';

type Tab = 'home' | 'explore' | 'profile';

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const TABS: { id: Tab; icon: React.ReactNode; label: string }[] = [
  { id: 'home', icon: <LayoutGrid size={20} />, label: 'Games' },
  { id: 'explore', icon: <Search size={20} />, label: 'Explore' },
  { id: 'profile', icon: <User size={20} />, label: 'Profile' },
];

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-20"
      style={{
        background: 'rgba(7,7,17,0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        paddingBottom: 'env(safe-area-inset-bottom, 8px)',
      }}
    >
      <div className="flex items-center">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="flex-1 flex flex-col items-center gap-1 py-3 cursor-pointer transition-all duration-150 active:scale-90 select-none"
            >
              <div
                style={{
                  color: isActive ? '#818CF8' : '#334155',
                  transition: 'color 0.15s',
                  filter: isActive ? 'drop-shadow(0 0 6px rgba(129,140,248,0.5))' : 'none',
                }}
              >
                {tab.icon}
              </div>
              <span
                className="text-[10px] font-semibold"
                style={{ color: isActive ? '#818CF8' : '#334155' }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
