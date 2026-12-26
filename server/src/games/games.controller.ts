import { Controller, Get, Param } from '@nestjs/common';
import { GamesService } from './games.service.js';

@Controller('/games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  readAll() {
    return this.gamesService.readAll();
  }

  @Get(':id')
  readOne(@Param('id') id: number) {
    return this.gamesService.readOne(id);
  }
}
