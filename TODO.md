1. Client calls POST /games/:gameId/recording/start.
2. NestJS checks whether a recording is already active.
3. NestJS starts Python and remembers the gameId associated with this recording session.
4. Python listens for Print Screen.
5. Python saves the image and sends a JSON message through stdout.
6. NestJS receives the message, creates a screenshot record associated with the active gameId.
7. NestJS emits a WebSocket event to the client.
8. Client updates its screenshot gallery.
9. Client calls POST /games/:gameId/recording/stop.
10. NestJS sends the stop command to Python and waits for its termination.
