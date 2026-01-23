import { fetchPostDetail } from "@/middlewares/postDetailMiddleware";
import { createSlice } from "@reduxjs/toolkit";

interface PostState {
  info: any;
  loading: boolean;
  error: string | null;
}

const initialState: PostState = {
  info: null,
  loading: false,
  error: null,
};

const postDetailSlice = createSlice({
  name: "post",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostDetail.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(fetchPostDetail.fulfilled, (state, action) => {
        ((state.loading = false), (state.info = action.payload));
      })
      .addCase(fetchPostDetail.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload as string));
      });
  },
});

export default postDetailSlice;
