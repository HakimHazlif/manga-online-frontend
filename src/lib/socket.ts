import { io, Socket } from 'socket.io-client';

const serverUrl = process.env.SERVER_URL;
let socket: Socket | null = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(serverUrl, {
      transports: ['websocket'],
      autoConnect: true,
    });

    socket.on('connect', () => {
      console.log('Connected to socket server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from socket server');
    });
  }

  return socket;
};
