import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { CreateGameDto } from './games.dto.js';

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

  @Post()
  create(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.create(createGameDto);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.gamesService.delete(id);
  }
}
