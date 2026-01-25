import axiosInstance from "@/utils/axios";
import { AxiosError } from "axios";
import { toast } from "sonner";

//GET NEWS FEED
export const getNewsFeed = async () => {
  try {
    const res = await axiosInstance.get("/api/posts/feed");
    const data = res.data;
    // console.log(data);
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Call API thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//GET NEWS FEED

//GET POSTS DETAIL
export const getPostDetail = async (id: string) => {
  try {
    const res = await axiosInstance.get(`/api/posts/${id}`);
    const data = res.data;
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Call API thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//GET POSTS DETAIL

//GET EXPLORE POSTS
export const getExplorePosts = async () => {
  try {
    const res = await axiosInstance.get("/api/posts/explore");
    const data = res.data;
    // console.log(data);
    return data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Call API thât bại");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//GET EXPLORE POSTS

//GET USER POSTS
export const getUserPosts = async (userId: string, accessToken: string) => {
  try {
    const res = await axiosInstance.get(`/api/posts/user/${userId}`, {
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
//GET USER POSTS

//CREATE POST
export const handleCreatePost = async (
  accessToken: string,
  formData: FormData,
) => {
  try {
    const res = await axiosInstance.post(`/api/posts`, formData, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.response?.data?.message || "Tạo post thất bại!");
      throw err;
    }
    toast.error("Đã có lỗi xảy ra");
    throw err;
  }
};
//CREATE POST

//UPDATE POST
export const handleUpdatePost = async (
  accessToken: string,
  postId: string,
  updateCaption: string,
) => {
  try {
    const res = await axiosInstance.patch(
      `/api/posts/${postId}`,
      {
        caption: updateCaption,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Cập nhật post thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//UPDATE POST

//DELETE POST
export const handleDeletePost = async (accessToken: string, postId: string) => {
  try {
    const res = await axiosInstance.delete(`/api/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Xóa post thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//DELETE POST

//LIKE POST
export const handleLikePost = async (accessToken: string, postId: string) => {
  try {
    const res = await axiosInstance.post(`/api/posts/${postId}/like`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
//LIKE POST

//UNLIKE POST
export const handleUnlikePost = async (accessToken: string, postId: string) => {
  try {
    const res = await axiosInstance.delete(`/api/posts/${postId}/like`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
//UNLIKE POST

//SAVE POST
export const handleSavePost = async (accessToken: string, postId: string) => {
  try {
    const res = await axiosInstance.post(`/api/posts/${postId}/save`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Save post thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//SAVE POST

//UNSAVE POST
export const handleUnSavePost = async (accessToken: string, postId: string) => {
  try {
    const res = await axiosInstance.delete(`/api/posts/${postId}/save`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Save post thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//UNSAVE POST

//CREATE COMMENT
export const handleCreateComment = async (
  accessToken: string,
  postId: string,
  content: string,
) => {
  try {
    const res = await axiosInstance.post(
      `/api/posts/${postId}/comments`,
      {
        content: content,
        parentCommentId: null,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Bình luận thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//CREATE COMMENT

//DELETE COMMENT
export const handleDeleteComment = async (
  accessToken: string,
  postId: string,
  commentId: string,
) => {
  try {
    const res = await axiosInstance.delete(
      `/api/posts/${postId}/comments/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    if (err instanceof AxiosError) {
      toast.error(err.message || "Bình luận thật bại!");
    } else {
      toast.error("Đã có lỗi xảy ra, xin vui lòng thử lại sai");
    }
  }
};
//DELETE COMMENT
