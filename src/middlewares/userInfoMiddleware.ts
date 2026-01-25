import { getUserPosts } from "@/services/postsService";
import {
  getFollowerUser,
  getFollowingUser,
  getOtherUserInfo,
  handleFollowUser,
  handleUnFollowUser,
} from "@/services/userInfoService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchOtherUserInfo = createAsyncThunk(
  "userInfo/fetchOtherUserInfo",
  async (
    { userId, accessToken }: { userId: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await getOtherUserInfo(userId, accessToken);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

export const fetchUserPosts = createAsyncThunk(
  "userInfo/fetchUserPosts",
  async (
    { userId, accessToken }: { userId: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await getUserPosts(userId, accessToken);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

export const fetchFollowUser = createAsyncThunk(
  "userInfo/fetchFollowUser",
  async (
    { userId, accessToken }: { userId: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleFollowUser(userId, accessToken);
      console.log(data);

      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

export const fetchUnFollowUser = createAsyncThunk(
  "userInfo/fetchUnFollowUser",
  async (
    { userId, accessToken }: { userId: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await handleUnFollowUser(userId, accessToken);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

export const fetchGetFollowerUser = createAsyncThunk(
  "userInfo/fetchGetFollowerUser",
  async ({ userId }: { userId: string }, { rejectWithValue }) => {
    try {
      const data = await getFollowerUser(userId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);

export const fetchGetFollowingUser = createAsyncThunk(
  "userInfo/fetchGetFollowingUser",
  async ({ userId }: { userId: string }, { rejectWithValue }) => {
    try {
      const data = await getFollowingUser(userId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);
