import type { Sport, SportMeta } from '../types';

export const SPORTS: SportMeta[] = [
  {
    id: 'badminton',
    label: 'Badminton',
    abbr: 'BD',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #D97706, #F59E0B)',
    borderColor: 'rgba(245,158,11,0.3)',
  },
  {
    id: 'football',
    label: 'Football',
    abbr: 'FB',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #059669, #10B981)',
    borderColor: 'rgba(16,185,129,0.3)',
  },
  {
    id: 'volleyball',
    label: 'Volleyball',
    abbr: 'VB',
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)',
    borderColor: 'rgba(59,130,246,0.3)',
  },
  {
    id: 'basketball',
    label: 'Basketball',
    abbr: 'BB',
    color: '#F97316',
    gradient: 'linear-gradient(135deg, #EA580C, #F97316)',
    borderColor: 'rgba(249,115,22,0.3)',
  },
  {
    id: 'tennis',
    label: 'Tennis',
    abbr: 'TN',
    color: '#84CC16',
    gradient: 'linear-gradient(135deg, #65A30D, #84CC16)',
    borderColor: 'rgba(132,204,22,0.3)',
  },
  {
    id: 'cricket',
    label: 'Cricket',
    abbr: 'CR',
    color: '#A78BFA',
    gradient: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
    borderColor: 'rgba(167,139,250,0.3)',
  },
  {
    id: 'pingpong',
    label: 'Ping Pong',
    abbr: 'PP',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #DB2777, #EC4899)',
    borderColor: 'rgba(236,72,153,0.3)',
  },
  {
    id: 'pickleball',
    label: 'Pickleball',
    abbr: 'PB',
    color: '#14B8A6',
    gradient: 'linear-gradient(135deg, #0D9488, #14B8A6)',
    borderColor: 'rgba(20,184,166,0.3)',
  },
  {
    id: 'futsal',
    label: 'Futsal',
    abbr: 'FS',
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, #0891B2, #06B6D4)',
    borderColor: 'rgba(6,182,212,0.3)',
  },
  {
    id: 'squash',
    label: 'Squash',
    abbr: 'SQ',
    color: '#F43F5E',
    gradient: 'linear-gradient(135deg, #E11D48, #F43F5E)',
    borderColor: 'rgba(244,63,94,0.3)',
  },
];

export const SPORT_MAP: Record<Sport, SportMeta> = Object.fromEntries(
  SPORTS.map((s) => [s.id, s])
) as Record<Sport, SportMeta>;

export function getSport(id: Sport): SportMeta {
  return SPORT_MAP[id] ?? SPORTS[0];
}
