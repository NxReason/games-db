import { Module } from '@nestjs/common';
import { GamesController } from './games.controller.js';
import { GamesService } from './games.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';
import { RecordingService } from './recording.service.js';
import { Screenshot } from './entities/screenshot.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Game, Screenshot])],
  controllers: [GamesController],
  providers: [GamesService, RecordingService],
})
export class GamesModule {}
