import { createSlice } from "@reduxjs/toolkit";
import {
  fetchConversations,
  fetchMessages,
  fetchSendMessage,
} from "@/middlewares/conversationsMiddleware";

interface ConversationState {
  conversations: any;
  messagesByConversation: Record<string, any[]>;
  currentConversationId: string | null;
  loading: boolean;
}

const initialState: ConversationState = {
  conversations: null,
  messagesByConversation: {},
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
  },
  extraReducers: (builder) => {
    builder
      /* ===== CONVERSATIONS ===== */
      .addCase(fetchConversations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload.data;
      })

      /* ===== MESSAGES ===== */
      .addCase(fetchMessages.fulfilled, (state, action) => {
        const { conversationId, messages } = action.payload.data;
        state.messagesByConversation[conversationId] = messages;
      })

      /* ===== SEND MESSAGE (OPTIMISTIC) ===== */
      .addCase(fetchSendMessage.fulfilled, (state, action) => {
        const msg = action.payload.data;
        const cid = msg.conversationId;

        if (!state.messagesByConversation[cid]) {
          state.messagesByConversation[cid] = [];
        }

        state.messagesByConversation[cid].push(msg);
      });
  },
});

export const { setCurrentConversation } = conversationSlice.actions;
export default conversationSlice;
