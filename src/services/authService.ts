import axiosInstance from "@/utils/axios";
import { AxiosError } from "axios";
import { toast } from "sonner";

//REGISTER
export const handleRegister = async (
  email: string,
  password: string,
  confirmPassword: string,
  fullName: string,
  username: string
) => {
  try {
    const res = await axiosInstance.post(
      "/api/auth/register",
      {
        email: email,
        username: username,
        password: password,
        confirmPassword: confirmPassword,
        fullName: fullName,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = res.data;
    // console.log(res);
    // console.log(data);
    return data;
  } catch (err) {
    // console.log(err);
    if (err instanceof AxiosError) {
      toast.error(err.message || "Đăng ký thất bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//REGISTER

//LOGIN
export const handleLogin = async (email: string, password: string) => {
  try {
    const res = await axiosInstance.post(
      "/api/auth/login",
      {
        email: email,
        password: password,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = res.data;
    // console.log(res);
    console.log(data);
    return data;
  } catch (err) {
    // console.log(err);
    if (err instanceof AxiosError) {
      toast.error(
        "Đăng nhập thất bại, vui lòng kiểm tra lại mật khẩu và tài khoản"
      );
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//LOGIN

//VERIFY EMAIL
export const handleVerifyEmail = async (token: string) => {
  try {
    const res = await axiosInstance.post(`/api/auth/verify-email/${token}`);
    const data = res.data;
    // console.log(res);
    // console.log(data);
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Xác thực thất bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//VERIFY EMAIL

//RESEND VERIFY EMAIL TOKEN
export const resendVerifyEmailToken = async (email: string) => {
  try {
    const res = await axiosInstance.post(
      `/api/auth/resend-verification-email`,
      {
        email: email,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = res.data;
    // console.log(res);
    // console.log(data);
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Gửi lại mã thất bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//RESEND VERIFY EMAIL TOKEN

//DELETE EMAIL
export const handleDeleteEmail = async () => {
  try {
    const res = await axiosInstance.post(`/api/auth/delete-user-by-email`, {
      email: "khanhthcsnt1@gmail.com",
    });
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//DELETE EMAIL

//LOGOUT
export const handleLogout = async (
  accessToken: string,
  refreshToken: string
) => {
  try {
    const res = await axiosInstance.post(
      "/api/auth/logout",
      {
        refreshToken: refreshToken,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    console.log(res);

    const data = res.data;
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Đăng xuất thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//LOGOUT

//RESET PASSWORD
export const handleResetPassword = async (email: string) => {
  try {
    const res = await axiosInstance.post(
      `/api/auth/forgot-password`,
      {
        email: email,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(res);
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error("Vui lòng nhập đúng email người dùng");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//RESET PASSWORD

//CHANGE PASSWORD AFTER FORGOT
export const handleChangePasswordAfterForgot = async (
  newPassword: string,
  confirmNewPassword: string,
  changePasswordToken: string
) => {
  try {
    const res = await axiosInstance.post(
      `/api/auth/reset-password/${changePasswordToken}`,
      {
        password: newPassword,
        confirmPassword: confirmNewPassword,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(res);
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Đăng xuất thất bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//CHANGE PASSWORD AFTER FORGOT

//CHANGE PASSWORD
export const handleChangePassword = async (
  accessToken: string,
  currentPassword: string,
  newPassword: string,
  confirmNewPassword: string
) => {
  try {
    const res = await axiosInstance.post(
      `/api/auth/change-password`,
      {
        currentPassword: currentPassword,
        newPassword: newPassword,
        confirmPassword: confirmNewPassword,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    console.log(res);
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error("Vui lòng nhập đúng mật khẩu hiện tại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//CHANGE PASSWORD
