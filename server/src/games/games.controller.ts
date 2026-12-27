import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { GamesService } from './games.service.js';
import { CreateGameDto, UpdateGameDto } from './games.dto.js';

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
  create(@Body() dto: CreateGameDto) {
    return this.gamesService.create(dto);
  }

  @Put()
  update(@Body() dto: UpdateGameDto) {
    console.log(dto);
    return this.gamesService.update(dto);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.gamesService.delete(id);
  }
}
