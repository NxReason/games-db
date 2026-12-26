import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private gamesRepo: Repository<Game>,
  ) {}

  readAll() {
    return this.gamesRepo.find();
  }

  readOne(id: number) {
    return this.gamesRepo.findOneBy({ id });
  }
}
