/**
 * Supabase client — swap in your project URL + anon key to go live.
 *
 * SQL schema to run in Supabase SQL editor:
 * ──────────────────────────────────────────
 *
 * create table games (
 *   id          uuid primary key default gen_random_uuid(),
 *   sport       text not null,
 *   location    text not null,
 *   starts_at   timestamptz not null,
 *   total_spots int not null default 4,
 *   filled_spots int not null default 0,
 *   created_by  uuid references auth.users,
 *   created_at  timestamptz default now(),
 *   status      text default 'open',
 *   note        text,
 *   is_recommended boolean default false
 * );
 *
 * create table game_players (
 *   id        uuid primary key default gen_random_uuid(),
 *   game_id   uuid references games on delete cascade,
 *   user_id   uuid references auth.users,
 *   joined_at timestamptz default now(),
 *   unique(game_id, user_id)
 * );
 *
 * create table user_profiles (
 *   id              uuid primary key references auth.users,
 *   name            text,
 *   sports          text[],
 *   is_available    boolean default false,
 *   available_until timestamptz
 * );
 *
 * -- Enable realtime on games table:
 * alter publication supabase_realtime add table games;
 * alter publication supabase_realtime add table game_players;
 *
 * -- RLS policies (simplified):
 * alter table games enable row level security;
 * create policy "anyone can read open games" on games for select using (status = 'open');
 * create policy "auth users can create games" on games for insert with check (auth.uid() = created_by);
 * create policy "auth users can join" on game_players for insert with check (auth.uid() = user_id);
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

export const isLive = Boolean(supabase);
