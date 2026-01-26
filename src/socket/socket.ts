import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const initSocket = (accessToken: string) => {
  if (!socket) {
    socket = io(import.meta.env.VITE_BASE_URL, {
      auth: {
        token: accessToken,
      },
    });
  }

  return socket;
};

export const getSocket = () => socket;
