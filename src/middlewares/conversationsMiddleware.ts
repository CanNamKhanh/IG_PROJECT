import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getConversations,
  handleCreateConversation,
  getMsgInConversation,
  handleSendTextMsg,
} from "@/services/conversationService";

// GET CONVERSATIONS
export const fetchConversations = createAsyncThunk(
  "conversation/fetchConversations",
  async (accessToken: string, { rejectWithValue }) => {
    try {
      return await getConversations(accessToken);
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || "Fetch conversations failed",
      );
    }
  },
);

// CREATE OR GET CONVERSATION
export const fetchCreateConversation = createAsyncThunk(
  "conversation/fetchCreateConversation",
  async (
    { accessToken, userId }: { accessToken: string; userId: string },
    { rejectWithValue },
  ) => {
    try {
      return await handleCreateConversation(accessToken, userId);
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data || "Create conversation failed",
      );
    }
  },
);

// GET MESSAGES IN CONVERSATION
export const fetchMessages = createAsyncThunk(
  "conversation/fetchMessages",
  async (
    {
      conversationId,
      accessToken,
    }: { conversationId: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      return await getMsgInConversation(conversationId, accessToken);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fetch messages failed");
    }
  },
);

// SEND TEXT MESSAGE
export const fetchSendMessage = createAsyncThunk(
  "conversation/sendMessage",
  async (
    {
      conversationId,
      recipientId,
      content,
      accessToken,
    }: {
      conversationId: string;
      recipientId: string;
      content: string;
      accessToken: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await handleSendTextMsg(
        conversationId,
        content,
        recipientId,
        accessToken,
      );
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Send message failed");
    }
  },
);
