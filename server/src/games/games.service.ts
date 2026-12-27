import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';
import { Repository } from 'typeorm';
import { CreateGameDto, UpdateGameDto } from './games.dto.js';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private gamesRepo: Repository<Game>,
  ) {}

  readAll() {
    return this.gamesRepo.find({
      relations: {
        screenshots: true,
      },
    });
  }

  readOne(id: number) {
    return this.gamesRepo.findOneBy({ id });
  }

  async create(dto: CreateGameDto) {
    // const game = new Game();
    // game.name = dto.name;
    const game = this.gamesRepo.create(dto);
    return this.gamesRepo.save(game);
  }

  async update(dto: UpdateGameDto) {
    const game = await this.gamesRepo.preload({
      ...dto,
    });

    if (!game) return null;

    return this.gamesRepo.save(game);
  }

  async delete(id: number) {
    const game = await this.gamesRepo.findOneBy({ id });
    if (!game) return null;
    return this.gamesRepo.remove(game);
  }
}
