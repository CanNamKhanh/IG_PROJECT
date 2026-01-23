import { fetchUserFriendSuggested } from "@/middlewares/friendSuggestedMiddleware";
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

const friendSuggestedSlice = createSlice({
  name: "friendSuggested",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserFriendSuggested.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(fetchUserFriendSuggested.fulfilled, (state, action) => {
        ((state.loading = false), (state.info = action.payload));
      })
      .addCase(fetchUserFriendSuggested.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload as string));
      });
  },
});

export default friendSuggestedSlice;
