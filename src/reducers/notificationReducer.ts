import { createSlice } from "@reduxjs/toolkit";

interface NotificationState {
  isOpen: boolean;
}

const initialState: NotificationState = {
  isOpen: false,
};

const NotificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    toggleNotification: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { toggleNotification } = NotificationSlice.actions;
export default NotificationSlice;
