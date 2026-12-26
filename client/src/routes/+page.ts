import type { PageLoad } from './$types';

type Game = {
  id?: number;
  name: string;
};

export const load: PageLoad = async ({ fetch }) => {
  const res = await fetch('http://localhost:3000/games');
  const games = res.ok ? ((await res.json()) as Game[]) : [];

  return {
    games,
  };
};
