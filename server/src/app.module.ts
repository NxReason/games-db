import { Module } from '@nestjs/common';
import { GamesModule } from './games/games.module.js';
import { DBModule } from './database.js';

@Module({
  imports: [DBModule, GamesModule],
})
export class AppModule {}
