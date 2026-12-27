import { Module } from '@nestjs/common';
import { GamesModule } from './games/games.module.js';
import { DBModule } from './database.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';

const StaticModule = ServeStaticModule.forRoot({
  serveRoot: '/uploads',
  rootPath: join(process.cwd(), 'uploads'),
});

@Module({
  imports: [StaticModule, DBModule, GamesModule],
})
export class AppModule {}
