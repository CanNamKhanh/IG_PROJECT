import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  fetchConversations,
  fetchMessages,
  fetchSendMessage,
} from "@/middlewares/conversationsMiddleware";

interface ConversationState {
  conversations: any;
  messagesByConversation: Record<string, any[]>;
  typing: Record<string, boolean>;
  currentConversationId: string | null;
  loading: boolean;
}

const initialState: ConversationState = {
  conversations: null,
  messagesByConversation: {},
  typing: {},
  currentConversationId: null,
  loading: false,
};

const conversationSlice = createSlice({
  name: "conversation",
  initialState,
  reducers: {
    setCurrentConversation: (state, action) => {
      state.currentConversationId = action.payload;
    },
    // Logic từ Socket: Khi nhận tin nhắn mới
    socketReceiveMessage: (
      state,
      action: PayloadAction<{ conversationId: string; message: any }>,
    ) => {
      const { conversationId, message } = action.payload;
      if (!state.messagesByConversation[conversationId]) {
        state.messagesByConversation[conversationId] = [];
      }
      state.messagesByConversation[conversationId].push(message);
    },
    socketSetTyping: (
      state,
      action: PayloadAction<{ conversationId: string; typing: boolean }>,
    ) => {
      state.typing[action.payload.conversationId] = action.payload.typing;
    },
    addLocalMsg: (state, action) => {
      const { conversationId, message } = action.payload;
      const cid = conversationId || "undefined";

      if (!state.messagesByConversation[cid]) {
        state.messagesByConversation[cid] = [];
      }
      state.messagesByConversation[cid].push(message);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload.data;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        const conversationId = action.meta.arg.conversationId;
        const messages = action.payload.data.messages;

        state.messagesByConversation[conversationId] = messages;
      });
  },
});

export const {
  setCurrentConversation,
  socketReceiveMessage,
  socketSetTyping,
  addLocalMsg,
} = conversationSlice.actions;

export default conversationSlice;
