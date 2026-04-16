import React from 'react';
import { Zap, Clock, Star, TrendingUp } from 'lucide-react';
import type { Game } from '../types';
import { GameCard } from './GameCard';
import { spotsLeft } from '../lib/time';

interface DashboardProps {
  urgentGames: Game[];
  soonGames: Game[];
  recommendedGames: Game[];
  allGames: Game[];
  joinedIds: Set<string>;
  onJoin: (gameId: string) => Promise<boolean>;
}

const EmptySection: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div
    className="rounded-2xl flex items-center gap-3 px-4 py-4"
    style={{ background: 'rgba(255,255,255,0.025)', border: '1px dashed rgba(255,255,255,0.07)' }}
  >
    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
      {icon}
    </div>
    <span className="text-sm text-slate-600">{text}</span>
  </div>
);

const SectionHeader: React.FC<{
  icon: React.ReactNode;
  title: string;
  count?: number;
  urgency?: boolean;
}> = ({ icon, title, count, urgency }) => (
  <div className="flex items-center justify-between mb-3">
    <div className="flex items-center gap-2">
      {icon}
      <span
        className="text-[11px] font-bold uppercase tracking-widest"
        style={{ color: urgency ? '#FCA5A5' : '#64748B' }}
      >
        {title}
      </span>
    </div>
    {count !== undefined && count > 0 && (
      <span
        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
        style={urgency
          ? { background: 'rgba(239,68,68,0.15)', color: '#FCA5A5', border: '1px solid rgba(239,68,68,0.2)' }
          : { background: 'rgba(255,255,255,0.06)', color: '#64748B' }}
      >
        {count}
      </span>
    )}
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({
  urgentGames,
  soonGames,
  recommendedGames,
  allGames,
  joinedIds,
  onJoin,
}) => {
  const openGames = allGames.filter((g) => g.status === 'open' && spotsLeft(g) > 0);

  return (
    <div className="px-4 pb-28 space-y-6 pt-2">

      {/* Hero banner when urgent games exist */}
      {urgentGames.length > 0 && (
        <div
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{
            background: 'linear-gradient(135deg, rgba(220,38,38,0.18), rgba(239,68,68,0.08))',
            border: '1px solid rgba(239,68,68,0.25)',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(239,68,68,0.2)' }}
          >
            <Zap size={18} fill="#EF4444" stroke="none" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">
              {urgentGames.length === 1
                ? '1 game needs you NOW'
                : `${urgentGames.length} games need 1 player`}
            </p>
            <p className="text-red-400/70 text-xs mt-0.5">
              Join in one tap — don't let them down
            </p>
          </div>
        </div>
      )}

      {/* URGENT SECTION */}
      <section>
        <SectionHeader
          icon={<Zap size={13} fill="#EF4444" stroke="none" />}
          title="Urgent — 1 Spot Left"
          count={urgentGames.length}
          urgency
        />
        {urgentGames.length === 0 ? (
          <EmptySection icon={<Zap size={16} color="#1E293B" />} text="No urgent games right now" />
        ) : (
          <div className="space-y-3">
            {urgentGames.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                isJoined={joinedIds.has(g.id)}
                onJoin={onJoin}
                featured
              />
            ))}
          </div>
        )}
      </section>

      {/* STARTING SOON */}
      <section>
        <SectionHeader
          icon={<Clock size={13} color="#F59E0B" />}
          title="Starting Soon"
          count={soonGames.length}
        />
        {soonGames.length === 0 ? (
          <EmptySection icon={<Clock size={16} color="#1E293B" />} text="Nothing starting soon" />
        ) : (
          <div className="space-y-2.5">
            {soonGames.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                isJoined={joinedIds.has(g.id)}
                onJoin={onJoin}
              />
            ))}
          </div>
        )}
      </section>

      {/* RECOMMENDED */}
      {recommendedGames.length > 0 && (
        <section>
          <SectionHeader
            icon={<Star size={13} color="#818CF8" fill="#818CF8" />}
            title="Recommended for You"
            count={recommendedGames.length}
          />
          <div className="space-y-2.5">
            {recommendedGames.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                isJoined={joinedIds.has(g.id)}
                onJoin={onJoin}
              />
            ))}
          </div>
        </section>
      )}

      {/* ALL OPEN GAMES */}
      {openGames.length > urgentGames.length + soonGames.length + recommendedGames.length && (
        <section>
          <SectionHeader
            icon={<TrendingUp size={13} color="#64748B" />}
            title="All Open Games"
          />
          <div className="space-y-2.5">
            {openGames
              .filter(
                (g) =>
                  !urgentGames.find((u) => u.id === g.id) &&
                  !soonGames.find((s) => s.id === g.id) &&
                  !recommendedGames.find((r) => r.id === g.id)
              )
              .map((g) => (
                <GameCard
                  key={g.id}
                  game={g}
                  isJoined={joinedIds.has(g.id)}
                  onJoin={onJoin}
                />
              ))}
          </div>
        </section>
      )}
    </div>
  );
};
