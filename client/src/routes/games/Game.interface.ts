export interface Screenshot {
  id: number;
  filename: string;
}

export interface Game {
  id?: number;
  name: string;
  screenshots: Screenshot[];
}
