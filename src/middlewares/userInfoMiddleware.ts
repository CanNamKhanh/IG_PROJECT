import { getUserPosts } from "@/services/postsService";
import { getOtherUserInfo } from "@/services/userInfoService";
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
