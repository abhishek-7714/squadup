import React, { useState, useCallback } from 'react';
import { MapPin, Clock, Zap } from 'lucide-react';
import type { Game } from '../types';
import { getSport } from '../lib/sports';
import { timeUntil, urgencyLevel, spotsLeft } from '../lib/time';
import { SlotIndicator } from './SlotIndicator';
import { JoinButton } from './JoinButton';
import { launchConfetti } from '../lib/confetti';

interface GameCardProps {
  game: Game;
  isJoined: boolean;
  onJoin: (gameId: string) => Promise<boolean>;
  featured?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ game, isJoined, onJoin, featured }) => {
  const sport = getSport(game.sport);
  const level = urgencyLevel(game);
  const left = spotsLeft(game);
  const isFull = game.status === 'full' || left <= 0;
  const [animateSlot, setAnimateSlot] = useState(false);

  const handleSuccess = useCallback(() => {
    setAnimateSlot(true);
    launchConfetti();
    setTimeout(() => setAnimateSlot(false), 1000);
  }, []);

  const cardClass = level === 'urgent' && !isFull ? 'urgent-card' : 'glass-card';
  const timeLabel = timeUntil(game.starts_at);
  const isNow = timeLabel === 'NOW';

  return (
    <div
      className={`${cardClass} p-4 flex flex-col gap-3 relative overflow-hidden transition-all duration-300`}
      style={featured ? { border: `1.5px solid ${sport.borderColor}` } : undefined}
    >
      {/* Sport colour accent stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-[20px]"
        style={{ background: sport.gradient }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mt-0.5">
        <div className="flex items-center gap-3">
          {/* Sport icon */}
          <div className="sport-icon" style={{ background: sport.gradient }}>
            {sport.abbr}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-white font-semibold text-[15px] leading-tight">
                {sport.label}
              </span>

              {/* Urgency badge */}
              {level === 'urgent' && !isFull && (
                <span className="badge-urgent">
                  <Zap size={9} fill="currentColor" />1 SPOT LEFT
                </span>
              )}
              {level === 'warning' && !isFull && (
                <span className="badge-soon">2 spots left</span>
              )}
              {game.is_recommended && level === 'normal' && (
                <span className="badge-rec">For You</span>
              )}
              {isFull && (
                <span
                  className="inline-flex items-center text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    color: '#475569',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  Full
                </span>
              )}
            </div>

            {/* Location */}
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={11} className="text-slate-500 flex-shrink-0" />
              <span className="text-slate-400 text-xs truncate max-w-[180px]">
                {game.location}
              </span>
            </div>
          </div>
        </div>

        {/* Time badge */}
        <div
          className="flex flex-col items-end gap-0.5 flex-shrink-0"
        >
          <div
            className="flex items-center gap-1 rounded-xl px-2.5 py-1"
            style={
              isNow
                ? { background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.25)' }
                : level === 'urgent'
                ? { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.2)' }
                : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }
            }
          >
            <Clock
              size={11}
              style={{ color: isNow ? '#10B981' : level === 'urgent' ? '#EF4444' : '#94A3B8' }}
            />
            <span
              className="text-xs font-semibold"
              style={{ color: isNow ? '#10B981' : level === 'urgent' ? '#FCA5A5' : '#CBD5E1' }}
            >
              {timeLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Note */}
      {game.note && (
        <p className="text-xs text-slate-400 -mt-1 pl-[56px] italic">{game.note}</p>
      )}

      {/* Slots + Join row */}
      <div className="flex items-center justify-between pl-[56px]">
        <SlotIndicator
          total={game.total_spots}
          filled={game.filled_spots}
          color={sport.color}
          animateLatest={animateSlot}
        />

        <JoinButton
          gameId={game.id}
          urgency={level}
          isFull={isFull}
          isJoined={isJoined}
          onJoin={onJoin}
          onSuccess={handleSuccess}
          compact
        />
      </div>
    </div>
  );
};
