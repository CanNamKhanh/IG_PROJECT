import { getUserFriendSuggest } from "@/services/userInfoService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUserFriendSuggested = createAsyncThunk(
  "friendSuggested/fetchUserFriendSuggested",
  async (
    { limitNum, accessToken }: { limitNum: string; accessToken: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await getUserFriendSuggest(limitNum, accessToken);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);
