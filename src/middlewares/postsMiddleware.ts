import {
  getExplorePosts,
  getNewsFeed,
  handleCreatePost,
  handleDeletePost,
  handleLikePost,
  handleUnlikePost,
  handleUpdatePost,
} from "@/services/postsService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getNewsFeed();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//EXPLORE POST
export const fetchExplorePosts = createAsyncThunk(
  "posts/fetchExplorePosts",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getExplorePosts();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//CREATE POST
export const fetchCreatePosts = createAsyncThunk(
  "posts/fetchCreatePosts",
  async (
    { accessToken, formData }: { accessToken: string; formData: FormData },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleCreatePost(accessToken, formData);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//UPDATE POST
export const fetchUpdatePosts = createAsyncThunk(
  "posts/fetchUpdatePosts",
  async (
    {
      accessToken,
      postId,
      updateCaption,
    }: { accessToken: string; postId: string; updateCaption: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleUpdatePost(accessToken, postId, updateCaption);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//DELETE POST
export const fetchDeletePosts = createAsyncThunk(
  "posts/fetchDeletePosts",
  async (
    { accessToken, postId }: { accessToken: string; postId: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleDeletePost(accessToken, postId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//LIKE POST
export const fetchLikePosts = createAsyncThunk(
  "posts/fetchLikePosts",
  async (
    { accessToken, postId }: { accessToken: string; postId: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleLikePost(accessToken, postId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

//UNLIKE POST
export const fetchUnLikePosts = createAsyncThunk(
  "posts/fetchUnLikePosts",
  async (
    { accessToken, postId }: { accessToken: string; postId: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleUnlikePost(accessToken, postId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);
