import { Injectable } from '@nestjs/common';
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import { InjectRepository } from '@nestjs/typeorm';
import { Screenshot } from './entities/screenshot.entity.js';
import { Repository } from 'typeorm';
import type { Game } from './entities/game.entity.js';
import { RecordingGateway } from './recording.gateway.js';

@Injectable()
export class RecordingService {
  private process: ChildProcessWithoutNullStreams | null = null;
  private gameId: number | null = null;

  constructor(
    @InjectRepository(Screenshot)
    private readonly screenshotRepo: Repository<Screenshot>,
    private readonly recordingGateway: RecordingGateway,
  ) {}

  start(gameId: number) {
    if (this.process) return;

    this.gameId = gameId;

    const scriptPath = join(process.cwd(), 'python', 'recorder.py');

    const child = spawn('python', [scriptPath], {
      stdio: 'pipe',
    });

    this.process = child;

    const reader = createInterface({ input: child.stdout });

    reader.on('line', (line) => {
      const message = JSON.parse(line);

      console.log('Python message:', message);
      if (message.type === 'screenshot_saved') {
        this.saveScreenshot(message.filename);
      }
    });

    child.on('close', () => {
      this.process = null;
      this.gameId = null;
    });

    child.stderr.on('data', (data) => {
      console.error('Python:', data.toString());
    });

    return { started: true };
  }

  stop() {
    if (!this.process) return;

    this.process.stdin.write(JSON.stringify({ type: 'stop' }) + '\n');

    return { stopped: true };
  }

  private async saveScreenshot(filename: string) {
    if (this.gameId === null) return;

    const gameId = this.gameId;

    const screenshot = this.screenshotRepo.create({
      filename,
      game: { id: gameId } as Game,
    });

    const savedScreenshot = await this.screenshotRepo.save(screenshot);

    this.recordingGateway.notifyScreenshot(gameId, savedScreenshot);
  }
}
