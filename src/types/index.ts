export type Sport =
  | 'badminton'
  | 'football'
  | 'volleyball'
  | 'basketball'
  | 'tennis'
  | 'cricket'
  | 'pingpong'
  | 'pickleball'
  | 'futsal'
  | 'squash';

export type GameStatus = 'open' | 'full' | 'cancelled' | 'completed';

export interface Game {
  id: string;
  sport: Sport;
  location: string;
  starts_at: Date;
  total_spots: number;
  filled_spots: number;
  created_by: string;
  created_at: Date;
  status: GameStatus;
  is_recommended?: boolean;
  note?: string;
}

export interface User {
  id: string;
  name: string;
  avatar_initials: string;
  sports: Sport[];
  is_available: boolean;
  available_until?: Date;
}

export interface SportMeta {
  id: Sport;
  label: string;
  abbr: string;
  color: string;
  gradient: string;
  borderColor: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'urgent' | 'join' | 'created' | 'starting';
  game_id?: string;
  at: Date;
  read: boolean;
}

export type JoinState = 'idle' | 'joining' | 'joined' | 'full';
