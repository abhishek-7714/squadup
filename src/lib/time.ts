import { formatDistanceToNowStrict, differenceInMinutes, format, isPast } from 'date-fns';

export function timeUntil(date: Date): string {
  const mins = differenceInMinutes(date, new Date());
  if (mins <= 0) return 'NOW';
  if (mins < 1) return 'in <1 min';
  if (mins === 1) return 'in 1 min';
  if (mins < 60) return `in ${mins} mins`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  if (rem === 0) return `in ${hrs}h`;
  return `in ${hrs}h ${rem}m`;
}

export function isStartingSoon(date: Date): boolean {
  const mins = differenceInMinutes(date, new Date());
  return mins >= 0 && mins <= 15;
}

export function isUrgent(game: { filled_spots: number; total_spots: number; starts_at: Date }): boolean {
  const spotsLeft = game.total_spots - game.filled_spots;
  return spotsLeft === 1 && !isPast(game.starts_at);
}

export function spotsLeft(game: { filled_spots: number; total_spots: number }): number {
  return game.total_spots - game.filled_spots;
}

export function urgencyLevel(game: { filled_spots: number; total_spots: number; starts_at: Date }): 'urgent' | 'warning' | 'normal' {
  const left = spotsLeft(game);
  if (left === 1) return 'urgent';
  if (left === 2) return 'warning';
  return 'normal';
}

export function formatTime(date: Date): string {
  return format(date, 'h:mm a');
}

export function relativeTime(date: Date): string {
  return formatDistanceToNowStrict(date, { addSuffix: true });
}
