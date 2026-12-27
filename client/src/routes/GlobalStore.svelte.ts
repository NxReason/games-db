import type { Game } from './games/Game.interface';

class GlobalStore {
  games: Game[] = $state([]);

  addGame(game: Game) {
    this.games.push(game);
  }

  updateGame(updatedGame: Game) {
    const targetGame = this.games.find(game => game.id === updatedGame.id);

    if (!targetGame) {
      console.error('UPDATE ERROR: no game with id ' + updatedGame.id);
      return;
    }

    targetGame.name = updatedGame.name;
  }

  removeGame(id: number) {
    this.games = this.games.filter(game => game.id !== id);
  }
}

export const globalStore = new GlobalStore();
