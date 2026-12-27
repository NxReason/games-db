import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Screenshot } from './screenshot.entity.js';

@Entity()
export class Game {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @OneToMany(() => Screenshot, (screenshot) => screenshot.game)
  screenshots: Relation<Screenshot[]>;
}
