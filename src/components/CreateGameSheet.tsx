import React, { useState } from 'react';
import { X, MapPin, Users, Send, ChevronDown, ChevronUp } from 'lucide-react';
import type { Sport, Game } from '../types';
import { SportSelector } from './SportSelector';
import { LOCATIONS } from '../lib/mockData';
import { getSport } from '../lib/sports';

interface CreateGameSheetProps {
  onClose: () => void;
  onCreate: (data: Omit<Game, 'id' | 'created_by' | 'created_at' | 'status' | 'filled_spots'>) => void;
}

type Step = 'sport' | 'details' | 'broadcasting';

const TIME_PRESETS = [
  { label: 'Now', mins: 0 },
  { label: '15m', mins: 15 },
  { label: '30m', mins: 30 },
  { label: '1h', mins: 60 },
];

export const CreateGameSheet: React.FC<CreateGameSheetProps> = ({ onClose, onCreate }) => {
  const [step, setStep] = useState<Step>('sport');
  const [sport, setSport] = useState<Sport | null>(null);
  const [location, setLocation] = useState('');
  const [locationFocus, setLocationFocus] = useState(false);
  const [timeMins, setTimeMins] = useState(0);
  const [spots, setSpots] = useState(4);
  const [note, setNote] = useState('');
  const [progress, setProgress] = useState(0);
  const [playersNotified, setPlayersNotified] = useState(0);
  const filteredLocations = LOCATIONS.filter(
    (l) => location.trim() && l.toLowerCase().includes(location.toLowerCase())
  ).slice(0, 5);

  const canProceedSport = sport !== null;
  const canProceedDetails = location.trim().length > 2 && spots >= 2;

  const handleBroadcast = () => {
    if (!sport || !canProceedDetails) return;
    setStep('broadcasting');

    // Simulate progress
    let prog = 0;
    let notified = 0;
    const interval = setInterval(() => {
      prog = Math.min(100, prog + Math.random() * 18 + 8);
      notified = Math.floor((prog / 100) * 47);
      setProgress(Math.round(prog));
      setPlayersNotified(notified);
      if (prog >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const startsAt = new Date(Date.now() + timeMins * 60_000);
          onCreate({
            sport: sport!,
            location: location.trim(),
            starts_at: startsAt,
            total_spots: spots,
            note: note.trim() || undefined,
          });
          onClose();
        }, 600);
      }
    }, 120);
  };

  const sportMeta = sport ? getSport(sport) : null;

  return (
    <>
      {/* Backdrop */}
      <div className="sheet-backdrop" onClick={onClose} />

      {/* Sheet */}
      <div className="bottom-sheet">
        <div className="drag-handle" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4">
          <div>
            <h2 className="text-white font-bold text-lg leading-tight">Create a Game</h2>
            <p className="text-slate-500 text-xs mt-0.5">
              {step === 'sport' ? 'Pick your sport' : step === 'details' ? 'Set location & time' : 'Broadcasting…'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer active:scale-90 transition-all"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            <X size={16} color="#64748B" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 px-5 pb-5">
          {(['sport', 'details'] as Step[]).map((s, i) => (
            <React.Fragment key={s}>
              <div
                className="flex items-center gap-1.5 cursor-pointer"
                onClick={() => step !== 'broadcasting' && setStep(s)}
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-200"
                  style={
                    (step === s) || (step === 'broadcasting')
                      ? { background: '#6366F1', color: '#fff' }
                      : step === 'details' && s === 'sport'
                      ? { background: '#10B981', color: '#fff' }
                      : { background: 'rgba(255,255,255,0.08)', color: '#475569' }
                  }
                >
                  {i + 1}
                </div>
                <span className="text-xs font-medium" style={{ color: step === s ? '#E2E8F0' : '#475569' }}>
                  {s === 'sport' ? 'Sport' : 'Details'}
                </span>
              </div>
              {i === 0 && (
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="px-5 pb-6">
          {/* STEP 1: Sport */}
          {step === 'sport' && (
            <div className="space-y-5 animate-[fadeIn_0.2s_ease]" style={{ animation: 'scaleIn 0.25s ease' }}>
              <SportSelector selected={sport} onChange={setSport} />
              <button
                onClick={() => canProceedSport && setStep('details')}
                disabled={!canProceedSport}
                className="w-full h-12 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95"
                style={
                  canProceedSport
                    ? { background: `linear-gradient(135deg,${sportMeta!.color}cc,${sportMeta!.color})`, color: '#fff', boxShadow: `0 4px 20px ${sportMeta!.color}40` }
                    : { background: 'rgba(255,255,255,0.05)', color: '#334155', cursor: 'not-allowed' }
                }
              >
                {sport ? `Continue with ${getSport(sport).label}` : 'Select a Sport'}
              </button>
            </div>
          )}

          {/* STEP 2: Details */}
          {step === 'details' && (
            <div className="space-y-4" style={{ animation: 'fadeUp 0.25s ease' }}>
              {/* Location */}
              <div className="relative">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                  Location
                </label>
                <div
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${locationFocus ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.09)'}`,
                  }}
                >
                  <MapPin size={16} color={locationFocus ? '#818CF8' : '#475569'} />
                  <input

                    type="text"
                    placeholder="Court, ground, or venue"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onFocus={() => setLocationFocus(true)}
                    onBlur={() => setTimeout(() => setLocationFocus(false), 150)}
                    className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
                    autoComplete="off"
                  />
                  {location && (
                    <button onClick={() => setLocation('')} className="cursor-pointer">
                      <X size={13} color="#475569" />
                    </button>
                  )}
                </div>

                {/* Suggestions */}
                {locationFocus && filteredLocations.length > 0 && (
                  <div
                    className="absolute z-10 w-full mt-1.5 rounded-2xl overflow-hidden"
                    style={{ background: '#161628', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 12px 32px rgba(0,0,0,0.5)' }}
                  >
                    {filteredLocations.map((loc) => (
                      <button
                        key={loc}
                        onMouseDown={() => { setLocation(loc); setLocationFocus(false); }}
                        className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <MapPin size={12} color="#6366F1" />
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Time */}
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                  Starting
                </label>
                <div className="flex gap-2">
                  {TIME_PRESETS.map((p) => (
                    <button
                      key={p.mins}
                      onClick={() => setTimeMins(p.mins)}
                      className="flex-1 h-10 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-90 cursor-pointer"
                      style={
                        timeMins === p.mins
                          ? { background: 'rgba(99,102,241,0.2)', color: '#818CF8', border: '1px solid rgba(99,102,241,0.4)' }
                          : { background: 'rgba(255,255,255,0.05)', color: '#64748B', border: '1px solid rgba(255,255,255,0.08)' }
                      }
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Players needed */}
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                  Total Players Needed
                </label>
                <div
                  className="flex items-center justify-between rounded-2xl px-4 py-3"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
                >
                  <div className="flex items-center gap-2">
                    <Users size={15} color="#475569" />
                    <span className="text-sm text-white font-semibold">{spots} players total</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setSpots((s) => Math.max(2, s - 1))}
                      className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-90 transition-all"
                      style={{ background: 'rgba(255,255,255,0.08)' }}
                    >
                      <ChevronDown size={14} color="#94A3B8" />
                    </button>
                    <button
                      onClick={() => setSpots((s) => Math.min(22, s + 1))}
                      className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-90 transition-all"
                      style={{ background: 'rgba(255,255,255,0.08)' }}
                    >
                      <ChevronUp size={14} color="#94A3B8" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional note */}
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                  Note <span className="text-slate-700 normal-case">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. casual game, bring your own racket"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={80}
                  className="w-full rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none bg-transparent"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
                />
              </div>

              {/* CTA */}
              <button
                onClick={handleBroadcast}
                disabled={!canProceedDetails}
                className="w-full h-12 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 mt-2"
                style={
                  canProceedDetails
                    ? {
                        background: 'linear-gradient(135deg,#6366F1,#818CF8)',
                        color: '#fff',
                        boxShadow: '0 4px 24px rgba(99,102,241,0.45)',
                      }
                    : { background: 'rgba(255,255,255,0.05)', color: '#334155', cursor: 'not-allowed' }
                }
              >
                <Send size={16} />
                Find Players
              </button>
            </div>
          )}

          {/* STEP 3: Broadcasting */}
          {step === 'broadcasting' && (
            <div className="flex flex-col items-center py-6 gap-5" style={{ animation: 'scaleIn 0.3s ease' }}>
              {/* Animated rings */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: '1.5px solid rgba(99,102,241,0.3)',
                      animation: `ping ${1.2 + i * 0.4}s ease-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#6366F1,#818CF8)', boxShadow: '0 0 30px rgba(99,102,241,0.4)' }}
                >
                  <Send size={24} color="#fff" />
                </div>
              </div>

              <div className="text-center">
                <p className="text-white font-bold text-base">Broadcasting…</p>
                <p className="text-slate-400 text-sm mt-1">
                  {playersNotified} players notified nearby
                </p>
              </div>

              {/* Progress bar */}
              <div className="w-full rounded-full h-1.5" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div
                  className="h-1.5 rounded-full transition-all duration-200"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg,#6366F1,#818CF8)',
                    boxShadow: '0 0 12px rgba(99,102,241,0.5)',
                  }}
                />
              </div>

              {progress >= 100 && (
                <div
                  className="flex items-center gap-2 rounded-2xl px-4 py-2"
                  style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
                >
                  <span className="text-sm font-semibold text-emerald-400">
                    Game is live! Players incoming…
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes ping {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { transform: scale(0.94); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
};
