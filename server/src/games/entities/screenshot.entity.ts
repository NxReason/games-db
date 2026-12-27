import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Game } from './game.entity.js';

@Entity()
export class Screenshot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  filename: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Game, (game) => game.screenshots, {
    onDelete: 'CASCADE',
  })
  game: Relation<Game>;
}
