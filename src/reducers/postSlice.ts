import {
  fetchCreatePosts,
  fetchDeletePosts,
  fetchExplorePosts,
  fetchLikePosts,
  fetchPosts,
  fetchSavePosts,
  fetchUnLikePosts,
  fetchUnSavePosts,
  fetchUpdatePosts,
} from "@/middlewares/postsMiddleware";
import { createSlice } from "@reduxjs/toolkit";

interface PostState {
  feed: any;
  explore: any;
  loadingFeed: boolean;
  loadingExplore: boolean;
  loadingCreate: boolean;
  loadingUpdate: boolean;
  loadingDelete: boolean;
  loadingLike: boolean;
  loadingUnLike: boolean;
  loadingSave: boolean;
  loadingUnSave: boolean;
  error: string | null;
}

const initialState: PostState = {
  feed: null,
  explore: null,
  loadingFeed: false,
  loadingExplore: false,
  loadingCreate: false,
  loadingUpdate: false,
  loadingDelete: false,
  loadingLike: false,
  loadingUnLike: false,
  loadingSave: false,
  loadingUnSave: false,
  error: null,
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ===== FEED POSTS =====
      .addCase(fetchPosts.pending, (state) => {
        state.loadingFeed = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loadingFeed = false;
        state.feed = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loadingFeed = false;
        state.error = action.payload as string;
      })

      // ===== EXPLORE POSTS =====
      .addCase(fetchExplorePosts.pending, (state) => {
        state.loadingExplore = true;
        state.error = null;
      })
      .addCase(fetchExplorePosts.fulfilled, (state, action) => {
        state.loadingExplore = false;
        state.explore = action.payload;
      })
      .addCase(fetchExplorePosts.rejected, (state, action) => {
        state.loadingExplore = false;
        state.error = action.payload as string;
      })

      // ===== CREATE POST =====
      .addCase(fetchCreatePosts.pending, (state) => {
        state.loadingCreate = true;
      })
      .addCase(fetchCreatePosts.fulfilled, (state, action) => {
        state.loadingCreate = false;

        if (state.feed?.data?.posts) {
          state.feed.data.posts.unshift(action.payload.data);
        }
      })
      .addCase(fetchCreatePosts.rejected, (state, action) => {
        state.loadingCreate = false;
        state.error = action.payload as string;
      })

      // ===== UPDATE POST =====
      .addCase(fetchUpdatePosts.pending, (state) => {
        state.loadingUpdate = true;
      })
      .addCase(fetchUpdatePosts.fulfilled, (state) => {
        state.loadingUpdate = false;
      })
      .addCase(fetchUpdatePosts.rejected, (state, action) => {
        state.loadingUpdate = false;
        state.error = action.payload as string;
      })

      // ===== DELETE POST =====
      .addCase(fetchDeletePosts.pending, (state) => {
        state.loadingDelete = true;
      })
      .addCase(fetchDeletePosts.fulfilled, (state) => {
        state.loadingDelete = false;
      })
      .addCase(fetchDeletePosts.rejected, (state, action) => {
        state.loadingDelete = false;
        state.error = action.payload as string;
      })

      // ===== LIKE POST =====
      .addCase(fetchLikePosts.pending, (state) => {
        state.loadingLike = true;
      })
      .addCase(fetchLikePosts.fulfilled, (state) => {
        state.loadingLike = false;
      })
      .addCase(fetchLikePosts.rejected, (state, action) => {
        state.loadingLike = false;
        state.error = action.payload as string;
      })

      // ===== UNLIKE POST =====
      .addCase(fetchUnLikePosts.pending, (state) => {
        state.loadingUnLike = true;
      })
      .addCase(fetchUnLikePosts.fulfilled, (state) => {
        state.loadingUnLike = false;
      })
      .addCase(fetchUnLikePosts.rejected, (state, action) => {
        state.loadingUnLike = false;
        state.error = action.payload as string;
      })

      // ===== SAVE POST =====
      .addCase(fetchSavePosts.pending, (state) => {
        state.loadingSave = true;
      })
      .addCase(fetchSavePosts.fulfilled, (state) => {
        state.loadingSave = false;
      })
      .addCase(fetchSavePosts.rejected, (state, action) => {
        state.loadingSave = false;
        state.error = action.payload as string;
      })

      // ===== UNSAVE POST =====
      .addCase(fetchUnSavePosts.pending, (state) => {
        state.loadingUnSave = true;
      })
      .addCase(fetchUnSavePosts.fulfilled, (state) => {
        state.loadingUnSave = false;
      })
      .addCase(fetchUnSavePosts.rejected, (state, action) => {
        state.loadingUnSave = false;
        state.error = action.payload as string;
      });
  },
});

export default postSlice;
