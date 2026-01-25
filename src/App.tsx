import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MessagePage from "./pages/MessagePage";
import NotFound from "./pages/NotFound";
import RegisterPage from "./pages/RegisterPage";
import { Route, Routes } from "react-router-dom";
import UserInfo from "./pages/UserInfo";
import PostDetailPage from "./pages/PostDetailPage";
import { Toaster } from "sonner";
import VerifyPage from "./pages/VerifyPage";
import ChangePasswordAfterForgotPage from "./pages/ChangePasswordAfterForgotPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import AccountEditPage from "./pages/AccountEditPage";
import FriendSuggestedPage from "./pages/FriendSuggestedPage";
import OtherUserInfoPage from "./pages/OtherUserInfoPage";
import ExplorePage from "./pages/ExplorePage";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  return (
    <>
      <Toaster position="top-right" richColors />

      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/message" element={<MessagePage />} />
            <Route path="/post-detail/:postId" element={<PostDetailPage />} />
            <Route path="/user-info" element={<UserInfo />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/account-edit" element={<AccountEditPage />} />
            <Route
              path="/other-user-info/:userId"
              element={<OtherUserInfoPage />}
            />
            <Route
              path="/relationship-suggestion"
              element={<FriendSuggestedPage />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/verify-email/:emailVerifyToken"
          element={<VerifyPage />}
        />
        <Route
          path="/reset-password/:token"
          element={<ChangePasswordAfterForgotPage />}
        />
        <Route path="/forgot-password" element={<ResetPasswordPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
      </Routes>
    </>
  );
}

export default App;
