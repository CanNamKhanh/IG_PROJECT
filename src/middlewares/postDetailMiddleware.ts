import { getPostDetail } from "@/services/postsService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPostDetail = createAsyncThunk(
  "post/fetchPostsDetail",
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getPostDetail(id);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Fail To Fetch");
    }
  },
);
