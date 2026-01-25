import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL;

const axiosInstance = axios.create({
  baseURL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

let isRefresh = false; // chỉ cho phép refresh token với thằng đầu tiên được chạy vào với lỗi 401
let listener: ((token: string) => void)[] = [];

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const refreshToken = localStorage.getItem("refresh_token");

    if (
      error.response?.status === 401 &&
      refreshToken &&
      !originalRequest._retry
    ) {
      if (!isRefresh) {
        isRefresh = true;
        originalRequest._retry = true;

        try {
          const res = await axios.post(`${baseURL}/api/auth/refresh-token`, {
            refreshToken: refreshToken,
          });

          // console.log("NEWTOKEN", res);

          localStorage.setItem("access_token", res.data.data.accessToken);
          localStorage.setItem("refresh_token", res.data.data.refreshToken);

          listener.forEach((callback) => callback(res.data.data.accessToken));
          listener = [];
          isRefresh = false;

          originalRequest.headers.Authorization = `Bearer ${res.data.data.accessToken}`;
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          isRefresh = false;
          listener = [];
          localStorage.clear();
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      } else {
        return new Promise((resolve) => {
          listener.push((newToken: string) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            resolve(axiosInstance(originalRequest));
          });
        });
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
