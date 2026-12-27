import type { Game, Screenshot } from './games/Game.interface';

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

  // Screenshots
  addScreenshot(game: Game, screenshot: Screenshot) {
    const targetGame = this.games.find(g => g.id === game.id);

    if (!targetGame) {
      console.error('UPDATE ERROR: no game with id ' + game.id);
      return;
    }

    targetGame.screenshots.push(screenshot);
  }
}

export const globalStore = new GlobalStore();
