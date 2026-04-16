import React, { useState, useEffect, useCallback } from 'react';
import type { Game, Notification } from '../types';
import { INITIAL_GAMES, MOCK_NOTIFICATIONS } from '../lib/mockData';
import { isUrgent, spotsLeft } from '../lib/time';

// Simulates someone joining a random game every ~15-30 seconds
function useRealtimeSimulation(
  _games: Game[],
  setGames: React.Dispatch<React.SetStateAction<Game[]>>,
  addNotification: (n: Notification) => void
) {
  useEffect(() => {
    const interval = setInterval(() => {
      setGames((prev) => {
        const joinable = prev.filter(
          (g) => g.status === 'open' && spotsLeft(g) > 1 && g.id !== 'g1'
        );
        if (joinable.length === 0) return prev;
        const target = joinable[Math.floor(Math.random() * joinable.length)];
        const updated = prev.map((g) => {
          if (g.id !== target.id) return g;
          const newFilled = g.filled_spots + 1;
          const newStatus = newFilled >= g.total_spots ? 'full' : 'open';
          const updatedGame = { ...g, filled_spots: newFilled, status: newStatus as Game['status'] };
          // If this fill leaves only 1 spot, fire an urgent notification
          if (spotsLeft(updatedGame) === 1) {
            setTimeout(() => {
              addNotification({
                id: `n-${Date.now()}`,
                message: `1 spot left at ${g.location.split(',')[0]}!`,
                type: 'urgent',
                game_id: g.id,
                at: new Date(),
                read: false,
              });
            }, 0);
          }
          return updatedGame;
        });
        return updated;
      });
    }, Math.random() * 15_000 + 12_000);
    return () => clearInterval(interval);
  }, []);
}

export function useGames() {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [joinedIds, setJoinedIds] = useState<Set<string>>(new Set());

  const addNotification = useCallback((n: Notification) => {
    setNotifications((prev) => [n, ...prev]);
  }, []);

  useRealtimeSimulation(games, setGames, addNotification);

  // Tick every 30s to keep time labels fresh
  const [, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 30_000);
    return () => clearInterval(t);
  }, []);

  const joinGame = useCallback(async (gameId: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 900)); // simulate network
    setGames((prev) =>
      prev.map((g) => {
        if (g.id !== gameId) return g;
        const newFilled = g.filled_spots + 1;
        return {
          ...g,
          filled_spots: newFilled,
          status: newFilled >= g.total_spots ? 'full' : 'open',
        };
      })
    );
    setJoinedIds((s) => new Set([...s, gameId]));
    return true;
  }, []);

  const createGame = useCallback(
    (data: Omit<Game, 'id' | 'created_by' | 'created_at' | 'status' | 'filled_spots'>) => {
      const newGame: Game = {
        ...data,
        id: `g-${Date.now()}`,
        created_by: 'u1',
        created_at: new Date(),
        status: 'open',
        filled_spots: 1, // creator counts as 1
      };
      setGames((prev) => [newGame, ...prev]);
      addNotification({
        id: `n-${Date.now()}`,
        message: `Your ${data.sport} game is live — broadcasting to nearby players!`,
        type: 'created',
        game_id: newGame.id,
        at: new Date(),
        read: false,
      });
    },
    [addNotification]
  );

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const urgentGames = games.filter(
    (g) => g.status === 'open' && isUrgent(g)
  );
  const soonGames = games.filter(
    (g) =>
      g.status === 'open' &&
      !isUrgent(g) &&
      spotsLeft(g) > 0
  ).sort((a, b) => a.starts_at.getTime() - b.starts_at.getTime()).slice(0, 3);

  const recommendedGames = games.filter(
    (g) => g.status === 'open' && g.is_recommended && !isUrgent(g)
  ).slice(0, 3);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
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
  };
}
