import axiosInstance from "@/utils/axios";
import { AxiosError } from "axios";
import { toast } from "sonner";

//GET USER INFO
export const getUserInfo = async (accessToken: string): Promise<any> => {
  try {
    const res = await axiosInstance.get(`/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res) return;
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
//GET USER INFO

//UPDATE USER INFO
export const handleUpdateUserInfo = async (
  accessToken: string,
  fullName: string,
  bio: string,
  website: string,
  gender: string,
  profilePicture?: File,
) => {
  try {
    const res = await axiosInstance.patch(
      `/api/users/profile`,
      {
        fullName: fullName,
        bio: bio,
        website: website,
        gender: gender,
        profilePicture: profilePicture,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      },
    );
    // console.log(res);
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Cập nhật thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//UPDATE USER INFO

//DELETE PROFILE PICTURE
export const handleDeleteProfilePicture = async (accessToken: string) => {
  try {
    const res = await axiosInstance.delete(
      `/api/users/profile/picture`,

      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    // console.log(res);
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Xóa ảnh thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//DELETE PROFILE PICTURE

//GET USER FRIEND SUGGESTION
export const getUserFriendSuggest = async (
  limitNum: string,
  accessToken: string,
): Promise<any> => {
  try {
    const res = await axiosInstance.get(
      `/api/users/suggested?limit=${limitNum}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    // console.log(res.data);
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
//GET USER FRIEND SUGGESTION

//GET OTHER USER INFO
export const getOtherUserInfo = async (userId: string, accessToken: string) => {
  try {
    const res = await axiosInstance.get(`/api/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//GET OTHER USER INFO

//FOLLOW USER
export const handleFollowUser = async (userId: string, accessToken: string) => {
  try {
    const res = await axiosInstance.post(`/api/follow/${userId}/follow`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//FOLLOW USER

//UNFOLLOW USER
export const handleUnFollowUser = async (
  userId: string,
  accessToken: string,
) => {
  try {
    const res = await axiosInstance.delete(`/api/follow/${userId}/follow`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//UNFOLLOW USER

//GET FOLLOWER
export const getFollowerUser = async (userId: string) => {
  try {
    const res = await axiosInstance.get(`/api/follow/${userId}/followers`);
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//GET FOLLOWER

//GET FOLLOWING
export const getFollowingUser = async (userId: string) => {
  try {
    const res = await axiosInstance.get(`/api/follow/${userId}/following`);
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//GET FOLLOWING
