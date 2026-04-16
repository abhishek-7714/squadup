import { useState, useCallback, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useGames } from './hooks/useGames';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CreateGameSheet } from './components/CreateGameSheet';
import { NotificationsSheet } from './components/NotificationsSheet';
import { Toast } from './components/Toast';
import { MOCK_USER } from './lib/mockData';
import type { User, Notification } from './types';

type Tab = 'home' | 'explore' | 'profile';

export default function App() {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [tab, setTab] = useState<Tab>('home');
  const [showCreate, setShowCreate] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeToast, setActiveToast] = useState<Notification | null>(null);

  const {
    games,
    urgentGames,
    soonGames,
    recommendedGames,
    notifications,
    unreadCount,
    joinedIds,
    joinGame,
    createGame,
    markNotificationsRead,
  } = useGames();

  // Show toasts for new notifications
  useEffect(() => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length > 0 && !activeToast) {
      setActiveToast(unread[0]);
    }
  }, [notifications]);

  const dismissToast = useCallback(() => setActiveToast(null), []);

  const handleToggleAvailability = useCallback((val: boolean) => {
    setUser((u) => ({ ...u, is_available: val }));
    if (val) {
      setActiveToast({
        id: `avail-${Date.now()}`,
        message: "You're visible to nearby games for 30 minutes",
        type: 'join',
        at: new Date(),
        read: false,
      });
    }
  }, []);

  const handleNotificationsClick = useCallback(() => {
    setShowNotifications(true);
    markNotificationsRead();
  }, [markNotificationsRead]);

  return (
    <div className="app-shell dark">
      {/* Confetti overlay */}
      <canvas id="confetti-canvas" />

      {/* Toast notification */}
      {activeToast && <Toast notification={activeToast} onDismiss={dismissToast} />}

      {/* App header */}
      <Header
        user={user}
        unreadCount={unreadCount}
        onToggleAvailability={handleToggleAvailability}
        onNotificationsClick={handleNotificationsClick}
      />

      {/* Main content */}
      <main>
        {tab === 'home' && (
          <Dashboard
            urgentGames={urgentGames}
            soonGames={soonGames}
            recommendedGames={recommendedGames}
            allGames={games}
            joinedIds={joinedIds}
            onJoin={joinGame}
          />
        )}

        {tab === 'explore' && (
          <div className="flex flex-col items-center py-20 px-4 gap-6">
            <div
              className="w-14 h-14 rounded-3xl flex items-center justify-center"
              style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="#818CF8" strokeWidth="2" />
                <path d="m21 21-4.35-4.35" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-xl">Explore All Games</p>
              <p className="text-slate-500 text-sm mt-1.5">Filter by sport, skill, or time</p>
            </div>
            <div className="w-full space-y-2">
              {(['badminton','football','volleyball','basketball','tennis','cricket','pickleball','pingpong'] as const).map((sport) => {
                const count = games.filter((g) => g.sport === sport && g.status === 'open').length;
                return (
                  <div
                    key={sport}
                    className="glass-card px-4 py-3.5 flex items-center justify-between cursor-pointer active:scale-98 transition-all"
                  >
                    <span className="text-white font-medium text-sm capitalize">{sport}</span>
                    <div className="flex items-center gap-2">
                      {count > 0 && (
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(99,102,241,0.15)', color: '#A5B4FC' }}
                        >
                          {count} open
                        </span>
                      )}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="m9 18 6-6-6-6" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="px-4 pt-4 pb-28 space-y-4">
            <div className="glass-card p-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-3xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#6366F1,#818CF8)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}
                >
                  {user.avatar_initials}
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg leading-tight">{user.name}</h2>
                  <p className="text-slate-500 text-sm">ISB Mohali · Batch 2025</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
                    <span className="text-xs font-medium text-emerald-400">Active player</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Games Joined', value: joinedIds.size },
                { label: 'Created', value: 2 },
                { label: 'Sports', value: user.sports.length },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <p className="text-white font-extrabold text-2xl">{stat.value}</p>
                  <p className="text-slate-500 text-[10px] mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-4">
              <p className="section-label mb-3">Preferred Sports</p>
              <div className="flex flex-wrap gap-2">
                {user.sports.map((sport) => (
                  <span
                    key={sport}
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl capitalize"
                    style={{ background: 'rgba(99,102,241,0.12)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.2)' }}
                  >
                    {sport}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FAB — Create Game */}
      <button
        className="fab"
        onClick={() => setShowCreate(true)}
        aria-label="Create game"
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

      {/* Bottom nav */}
      <BottomNav active={tab} onChange={setTab} />

      {/* Sheets */}
      {showCreate && (
        <CreateGameSheet
          onClose={() => setShowCreate(false)}
          onCreate={(data) => {
            createGame(data);
            setShowCreate(false);
          }}
        />
      )}

      {showNotifications && (
        <NotificationsSheet
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
        />
      )}
    </div>
  );
}
