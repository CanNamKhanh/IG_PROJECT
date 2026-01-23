import {
  fetchOtherUserInfo,
  fetchUserPosts,
} from "@/middlewares/userInfoMiddleware";
import { createSlice } from "@reduxjs/toolkit";

interface UserState {
  posts: any;
  postsLoading: boolean;
  info: any;
  loading: boolean;
  error: string | null;
  byId: Record<string, any>;
}

const initialState: UserState = {
  posts: null,
  postsLoading: false,
  info: null,
  loading: false,
  error: null,
  byId: {},
};

const userInfoSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOtherUserInfo.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(fetchOtherUserInfo.fulfilled, (state, action) => {
        state.loading = false;

        const user = action.payload.data;
        state.byId[user._id] = user;

        if (!state.info || state.info.data._id === user._id) {
          state.info = action.payload;
        }
      })
      .addCase(fetchOtherUserInfo.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload as string));
      })

      .addCase(fetchUserPosts.pending, (state) => {
        ((state.postsLoading = true), (state.error = null));
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        ((state.postsLoading = false), (state.posts = action.payload));
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        ((state.postsLoading = false),
          (state.error = action.payload as string));
      });
  },
});

export default userInfoSlice;
