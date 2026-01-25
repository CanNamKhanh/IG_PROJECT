// import postReducer from "@/reducers/postReducer";
import authSlice from "@/reducers/authSlice";
import conversationSlice from "@/reducers/conversationsSlice";
import friendSuggestedSlice from "@/reducers/friendSuggestedSlice";
import NotificationSlice from "@/reducers/notificationSlice";
import postDetailSlice from "@/reducers/postDetailSlice";
import postSlice from "@/reducers/postSlice";
import searchSlice from "@/reducers/searchSlice";
import userInfoSlice from "@/reducers/userInfoSlice";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    postsDetail: postDetailSlice.reducer,
    posts: postSlice.reducer,
    search: searchSlice.reducer,
    notification: NotificationSlice.reducer,
    auth: authSlice.reducer,
    friendSuggested: friendSuggestedSlice.reducer,
    userInfo: userInfoSlice.reducer,
    conversations: conversationSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
