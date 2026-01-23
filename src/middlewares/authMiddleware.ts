import { getUserInfo } from "@/services/userInfoService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUserInfo = createAsyncThunk(
  "user/fetchUserInfo",
  async (accessToken: string, { rejectWithValue }) => {
    try {
      const data = await getUserInfo(accessToken);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);
