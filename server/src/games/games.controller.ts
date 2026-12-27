import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { GamesService } from './games.service.js';
import { CreateGameDto, UpdateGameDto } from './games.dto.js';
import { RecordingService } from './recording.service.js';

@Controller('/games')
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
    private readonly recordingService: RecordingService,
  ) {}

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

  // Recording
  @Get(':id/recording/start')
  startRecording(@Param('id', ParseIntPipe) id: number) {
    this.recordingService.start(id);
  }

  @Get(':id/recording/stop')
  stopRecording(@Param('id') id: number) {
    this.recordingService.stop();
  }
}
