import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './games/entities/game.entity.js';
import { Screenshot } from './games/entities/screenshot.entity.js';

export const DBModule = TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5431,
  username: 'nxr',
  password: 'secret',
  database: 'gamedb',
  entities: [Game, Screenshot],
  synchronize: true,
});
