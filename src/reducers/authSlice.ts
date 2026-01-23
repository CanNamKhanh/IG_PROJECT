import { fetchUserInfo } from "@/middlewares/authMiddleware";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  info: any;
  loading: boolean;
  error: string | null;
  email: string;
}

const initialState: UserState = {
  info: null,
  loading: false,
  error: null,
  email: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    saveEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    saveUserInfo: (state, action: PayloadAction<Partial<UserState>>) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserInfo.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        ((state.loading = false), (state.info = action.payload));
      })
      .addCase(fetchUserInfo.rejected, (state, action) => {
        ((state.loading = false), (state.error = action.payload as string));
      });
  },
});

export const { saveEmail, saveUserInfo } = authSlice.actions;
export default authSlice;
