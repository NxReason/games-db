import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
  },
})
export class RecordingGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('game.join')
  handleJoin(@MessageBody() gameId: number, @ConnectedSocket() client: Socket) {
    client.join(`game:${gameId}`);
  }

  notifyScreenshot(gameId: number, screenshot: object) {
    this.server.to(`game:${gameId}`).emit(`screenshot.created`, screenshot);
  }
}
