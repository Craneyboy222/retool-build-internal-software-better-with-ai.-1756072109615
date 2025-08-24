import { Server } from 'socket.io';

let io: Server | null = null;

export const initNotificationService = (server: any) => {
  io = new Server(server);
  io.on('connection', (socket) => {
    console.log('New client connected');
    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });
};

export const sendNotification = (event: string, data: any) => {
  if (io) {
    io.emit(event, data);
  }
};
