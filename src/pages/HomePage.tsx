import { Skeleton } from "@/components/ui/skeleton";
import { Copyright, User } from "lucide-react";

import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/stores/store";
import { fetchUserInfo } from "@/middlewares/authMiddleware";
import { fetchPosts } from "@/middlewares/postsMiddleware";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { fetchUserFriendSuggested } from "@/middlewares/friendSuggestedMiddleware";
import PostItem from "@/components/PostItem";

function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) return null;

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;
    dispatch(fetchUserInfo(accessToken));
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchUserFriendSuggested({
        limitNum: "5",
        accessToken: accessToken,
      }),
    );
  }, [dispatch]);

  const userInfo = useSelector((state: RootState) => {
    // console.log("auth", state.auth);
    return state.auth;
  });
  const posts = useSelector((state: RootState) => {
    // console.log("posts", state.posts);
    return state.posts;
  });
  const friendSuggested = useSelector((state: RootState) => {
    // console.log(state.friendSuggested);
    return state.friendSuggested;
  });

  if (posts.loadingFeed)
    return (
      <>
        <Spinner className="scale-200 mt-80" />
      </>
    );

  return (
    <div className="flex pt-5 overflow-y-scroll h-screen absolute left-90 px-10">
      <div className="ts-posts-section flex flex-col w-[65%]">
        <div className="ts-reels flex gap-5">
          <div className="user-1 flex flex-col items-center">
            <div className="w-22 h-22 border-3 border-green-500 rounded-full cursor-pointer">
              <img
                className="w-full h-full object-cover rounded-full p-1"
                src="https://www.thanglongwaterpuppet.org/wp-content/uploads/2025/10/anh-tokuda-che-vui-nhon-thuong-xuat-hien-trong-phan-binh-luan-khien-ai-cung-cuoi.jpg"
                alt=""
              />
            </div>
            <p className="text-[12px]">Tokuda</p>
          </div>
          <div className="user-2 flex flex-col items-center">
            <div className="w-22 h-22 border-3 border-green-500 rounded-full cursor-pointer">
              <img
                className="w-full h-full object-cover rounded-full p-1"
                src="https://www.thanglongwaterpuppet.org/wp-content/uploads/2025/10/anh-tokuda-che-vui-nhon-thuong-xuat-hien-trong-phan-binh-luan-khien-ai-cung-cuoi.jpg"
                alt=""
              />
            </div>
            <p className="text-[12px]">Tokuda</p>
          </div>
          <div className="user-3 flex flex-col items-center">
            <div className="w-22 h-22 border-3 border-green-500 rounded-full cursor-pointer">
              <img
                className="w-full h-full object-cover rounded-full p-1"
                src="https://www.thanglongwaterpuppet.org/wp-content/uploads/2025/10/anh-tokuda-che-vui-nhon-thuong-xuat-hien-trong-phan-binh-luan-khien-ai-cung-cuoi.jpg"
                alt=""
              />
            </div>
            <p className="text-[12px]">Tokuda</p>
          </div>
          <div className="user-4 flex flex-col items-center">
            <div className="w-22 h-22 border-3 border-green-500 rounded-full cursor-pointer">
              <img
                className="w-full h-full object-cover rounded-full p-1"
                src="https://www.thanglongwaterpuppet.org/wp-content/uploads/2025/10/anh-tokuda-che-vui-nhon-thuong-xuat-hien-trong-phan-binh-luan-khien-ai-cung-cuoi.jpg"
                alt=""
              />
            </div>
            <p className="text-[12px]">Tokuda</p>
          </div>
          <div className="user-5 flex flex-col items-center">
            <div className="w-22 h-22 border-3 border-green-500 rounded-full cursor-pointer">
              <img
                className="w-full h-full object-cover rounded-full p-1"
                src="https://www.thanglongwaterpuppet.org/wp-content/uploads/2025/10/anh-tokuda-che-vui-nhon-thuong-xuat-hien-trong-phan-binh-luan-khien-ai-cung-cuoi.jpg"
                alt=""
              />
            </div>
            <p className="text-[12px]">Tokuda</p>
          </div>
        </div>
        {/* End Reels */}
        {/* POSTS */}
        <div className="ts-posts w-[67%] ml-18 mt-10 flex flex-col gap-11">
          {posts?.feed?.data?.posts.map((item: any) => {
            // console.log(item);

            return (
              <PostItem key={item._id} item={item} accessToken={accessToken} />
            );
          })}
        </div>
        {/* POSTS */}
      </div>
      {/* End Posts Sections */}
      <div className="ts-relationship-section w-[30%]">
        <NavLink
          to={"/user-info"}
          className="ts-user mt-5 flex items-center justify-between cursor-pointer"
        >
          {accessToken ? (
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                <AvatarImage
                  src={`${import.meta.env.VITE_BASE_URL}${userInfo?.info?.data?.profilePicture}`}
                  className="object-cover"
                />
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-medium">
                  {userInfo?.info?.data?.username}
                </span>
                <span className="text-gray-500">
                  {userInfo?.info?.data?.fullName}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-52.5" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
          )}
          <div className="text-blue-700 font-medium hover:underline text-[12px] justify-between cursor-pointer">
            Chuyển
          </div>
        </NavLink>
        <div className="ts-relationship-suggestion flex flex-col gap-3 py-10">
          <div className="flex justify-between text-[14px] font-medium mb-2 items-center">
            <p className="text-gray-500">Gợi ý cho bạn</p>
            <NavLink to={"/relationship-suggestion"} className={"text-[12px]"}>
              Xem tất cả
            </NavLink>
          </div>
          {friendSuggested?.info?.data.map((item: any, index: string) => (
            <NavLink
              to={`/other-user-info/${item._id}`}
              className="flex items-center justify-between cursor-pointer "
              key={index}
            >
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                  <AvatarImage
                    src={`${import.meta.env.VITE_BASE_URL}${item.profilePicture}`}
                    className="object-cover"
                  />
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium">{item.username}</span>
                  <span className="text-gray-500">{item.fullName}</span>
                </div>
              </div>
              <div className="text-blue-700 font-medium hover:underline text-[12px] justify-between">
                Theo dõi
              </div>
            </NavLink>
          ))}
        </div>
        <div className="footer">
          <div>
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://about.instagram.com/"
            >
              Giới thiệu
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://help.instagram.com/"
            >
              Trợ giúp
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://about.instagram.com/blog/"
            >
              Báo chí
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://developers.facebook.com/docs/instagram-platform"
            >
              API
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://about.instagram.com/about-us/careers"
            >
              Việc làm
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://privacycenter.instagram.com/policy/?entry_point=ig_help_center_data_policy_redirect"
            >
              Quyền riêng tư
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://help.instagram.com/581066165581870/"
            >
              Điều khoản
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://www.instagram.com/explore/locations/"
            >
              Vị trí
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://www.instagram.com/language/preferences/"
            >
              Ngôn ngữ
            </a>
            ·
            <a
              className="text-[12px] hover:underline text-gray-500"
              href="https://accountscenter.instagram.com/meta_verified/17841440497090167/?entrypoint=web_footer#"
            >
              Meta đã xác minh
            </a>
          </div>
          <p className="flex text-[12px] mt-5 hover:underline text-gray-500 items-center gap-1">
            <Copyright size={12} /> 2026 INSTAGRAM FROM META
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
