// import postReducer from "@/reducers/postReducer";
import NotificationSlice from "@/reducers/notificationReducer";
import searchSlice from "@/reducers/searchReducer";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // posts: postReducer,
    search: searchSlice.reducer,
    notification: NotificationSlice.reducer,
  },
});
