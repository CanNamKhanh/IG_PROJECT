import {
  fetchFollowUser,
  fetchGetFollowerUser,
  fetchGetFollowingUser,
  fetchOtherUserInfo,
  fetchUnFollowUser,
  fetchUserPosts,
} from "@/middlewares/userInfoMiddleware";
import { createSlice } from "@reduxjs/toolkit";

interface UserState {
  //USER FOR FEED (PostItem)
  byId: Record<string, any>;
  loadingById: Record<string, boolean>;
  errorById: Record<string, string | null>;

  //USE FOR PROFILE PAGE
  info: any;
  loading: boolean;
  error: string | null;

  //USER POST
  posts: any;
  postsLoading: boolean;

  //FOLLOWER || FOLLOWING
  follower: any;
  following: any;
}

const initialState: UserState = {
  byId: {},
  loadingById: {},
  errorById: {},

  info: null,
  loading: false,
  error: null,

  posts: null,
  postsLoading: false,

  follower: [],
  following: [],
};

const userInfoSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      /* ================== FETCH OTHER USER INFO (FEED) ================== */
      .addCase(fetchOtherUserInfo.pending, (state, action) => {
        const userId = action.meta.arg.userId;
        state.loadingById[userId] = true;
        state.errorById[userId] = null;
      })
      .addCase(fetchOtherUserInfo.fulfilled, (state, action) => {
        const user = action.payload.data;

        state.byId[user._id] = user;
        state.loadingById[user._id] = false;
        state.errorById[user._id] = null;
      })
      .addCase(fetchOtherUserInfo.rejected, (state, action) => {
        const userId = action.meta.arg.userId;

        state.loadingById[userId] = false;
        state.errorById[userId] = action.payload as string;
      })

      /* ================== FETCH USER POSTS (PROFILE) ================== */
      .addCase(fetchUserPosts.pending, (state) => {
        state.postsLoading = true;
        state.error = null;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.postsLoading = false;
        state.posts = action.payload;
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.postsLoading = false;
        state.error = action.payload as string;
      })

      /* ================== FETCH FOLLOW USER (PROFILE) ================== */
      .addCase(fetchFollowUser.fulfilled, (state, action) => {
        const user = action.payload.data;

        if (!user?._id) return;

        state.byId[user._id] = {
          ...state.byId[user._id],
          ...user,
        };

        if (state.info?.data?._id === user._id) {
          state.info.data = {
            ...state.info.data,
            ...user,
          };
        }
      })

      /* ================== FETCH UNFOLLOW USER (PROFILE) ================== */
      .addCase(fetchUnFollowUser.fulfilled, (state, action) => {
        const user = action.payload.data;

        if (!user?._id) return;

        state.byId[user._id] = {
          ...state.byId[user._id],
          ...user,
        };

        if (state.info?.data?._id === user._id) {
          state.info.data = {
            ...state.info.data,
            ...user,
          };
        }
      })

      .addCase(fetchGetFollowerUser.fulfilled, (state, action) => {
        state.postsLoading = false;
        state.follower = action.payload;
      })

      .addCase(fetchGetFollowingUser.fulfilled, (state, action) => {
        state.postsLoading = false;
        state.following = action.payload;
      });
  },
});

export default userInfoSlice;
