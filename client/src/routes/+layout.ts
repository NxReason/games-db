import type { LayoutLoad } from './$types';
import type { Game } from './games/Game.interface';

export const load: LayoutLoad = async ({ fetch }) => {
  const res = await fetch('http://localhost:3000/games');
  const games = res.ok ? ((await res.json()) as Game[]) : [];

  return {
    gamesServer: games,
  };
};
