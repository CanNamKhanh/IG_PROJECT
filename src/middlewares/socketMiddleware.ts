import { createAsyncThunk } from "@reduxjs/toolkit";
import { initSocket } from "@/socket/socket";

export const connectSocketThunk = createAsyncThunk(
  "socket/connect",
  async (accessToken: string, { dispatch }) => {
    const socket = initSocket(accessToken);

    socket.on("new_message", (payload: any) => {
      const message = payload.data || payload.message || payload;

      const conversationId =
        message.conversationId || message.conversation?._id || message.roomId;

      if (conversationId) {
        dispatch(
          socketReceiveMessage({
            conversationId,
            message,
          }),
        );
      }
    });

    socket.on("user_typing", ({ conversationId }: any) => {
      dispatch(socketSetTyping({ conversationId, typing: true }));
    });

    socket.on("user_stop_typing", ({ conversationId }: any) => {
      dispatch(socketSetTyping({ conversationId, typing: false }));
    });

    return true;
  },
);

import { getSocket } from "@/socket/socket";
import {
  socketReceiveMessage,
  socketSetTyping,
} from "@/reducers/conversationsSlice";

export const emitTypingThunk = createAsyncThunk(
  "socket/emitTyping",
  async ({
    conversationId,
    recipientId,
  }: {
    conversationId: string;
    recipientId: string;
  }) => {
    const socket = getSocket();
    socket?.emit("typing", {
      conversationId,
      recipientId,
    });
  },
);

export const emitStopTypingThunk = createAsyncThunk(
  "socket/emitStopTyping",
  async ({
    conversationId,
    recipientId,
  }: {
    conversationId: string;
    recipientId: string;
  }) => {
    const socket = getSocket();
    socket?.emit("stop_typing", {
      conversationId,
      recipientId,
    });
  },
);
