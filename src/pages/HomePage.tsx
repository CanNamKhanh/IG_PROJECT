import { Skeleton } from "@/components/ui/skeleton";
import {
  Bookmark,
  Copyright,
  Ellipsis,
  Heart,
  MessageCircle,
  Send,
  User,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NavLink } from "react-router-dom";
import { DialogClose, DialogDescription } from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import PostDetail from "@/components/PostDetail";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/stores/store";
import { fetchUserInfo } from "@/middlewares/authMiddleware";
import { fetchPosts } from "@/middlewares/postsMiddleware";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { fetchUserFriendSuggested } from "@/middlewares/friendSuggestedMiddleware";
import { getOtherUserInfo } from "@/services/userInfoService";

function HomePage() {
  const [usersMap, setUsersMap] = useState<Record<string, any>>({});
  const dispatch = useDispatch<AppDispatch>();
  const [liked, setLiked] = useState(false);
  const [fav, setFav] = useState(false);
  const handleLike = () => {
    setLiked(!liked);
  };
  const handleFav = () => {
    setFav(!fav);
  };

  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) return;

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

  useEffect(() => {
    if (!posts?.feed?.data?.posts) return;
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;
    const uniqueUserIds = Array.from(
      new Set<string>(posts.feed.data.posts.map((p: any) => p.userId._id)),
    );

    Promise.all(
      uniqueUserIds.map((userId: string) =>
        getOtherUserInfo(userId, accessToken),
      ),
    ).then((results) => {
      const map: Record<string, any> = {};
      results.forEach((res) => {
        map[res.data._id] = res.data;
      });
      setUsersMap(map);
    });
  }, [posts.feed]);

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
          {posts?.feed?.data?.posts.map((item: any, index: string) => {
            const user = usersMap[item.userId._id];
            if (!user) return;
            // console.log(user);

            return (
              <div className="ts-post" id={item._id} key={index}>
                <div className="ts-post-avt flex items-center justify-between">
                  <NavLink
                    to={`/other-user-info/${item.userId._id}`}
                    className="flex items-center gap-3"
                  >
                    <Avatar className="w-8 h-8 border border-black ml-1">
                      {userInfo.info?.data?.profilePicture && (
                        <AvatarImage
                          src={`${import.meta.env.VITE_BASE_URL}${user.profilePicture}`}
                        />
                      )}
                      <AvatarFallback>
                        <User />
                      </AvatarFallback>
                    </Avatar>
                    <p className="font-medium text-[13px]">
                      {item.userId.username}
                    </p>
                  </NavLink>
                  <Dialog>
                    <DialogTrigger>
                      <Ellipsis
                        onClick={() => {
                          console.log(item._id);
                        }}
                        className="cursor-pointer hover:scale-110"
                      />
                    </DialogTrigger>
                    <DialogContent className="[&>button]:hidden rounded-3xl w-110 p-0">
                      <DialogTitle className="sr-only"></DialogTitle>
                      <DialogHeader className="gap-0">
                        <div className="text-red-500 font-medium text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-3xl">
                          Báo cáo
                        </div>
                        <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Không quan tâm
                        </div>
                        <NavLink
                          to={`/post-detail/${item._id}`}
                          className={
                            "text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]"
                          }
                        >
                          Đi đến bài viết
                        </NavLink>
                        <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Chia sẻ lên...
                        </div>
                        {/* <Separator className="p-0" /> */}
                        <div className="text-center py-3 border-b active:bg-gray-200 select-none text-[14px] cursor-pointer">
                          Sao chép liên kết
                        </div>
                        <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Nhúng
                        </div>
                        <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Giới thiệu về tài khoản này
                        </div>
                      </DialogHeader>
                      <div className="flex justify-center w-full cursor-pointer">
                        <DialogClose asChild>
                          <Button className="cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white font-medium w-full rounded-b-3xl rounded-t-none -mt-4 h-11">
                            Hủy
                          </Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="ts-post-pic min-h-100 flex items-center bg-black my-3 rounded-[5px]">
                  {item.image ? (
                    <img
                      className="rounded-[5px] w-full"
                      src={`${import.meta.env.VITE_BASE_URL}${item.image}`}
                      alt=""
                    />
                  ) : (
                    <iframe
                      className="rounded-[5px] w-full"
                      src={`${import.meta.env.VITE_BASE_URL}${item.video}`}
                    />
                  )}
                </div>
                <div className="ts-post-action flex justify-between w-full px-2 pb-2">
                  <div className="flex gap-3">
                    <div className="flex items-center gap-2">
                      <Heart
                        onClick={handleLike}
                        className={`cursor-pointer hover:scale-110 ${
                          liked ? "text-red-500 fill-red-500" : "text-black"
                        }`}
                      />
                      <span className="font-medium">{item.likes}</span>
                    </div>
                    <Dialog>
                      <DialogTrigger>
                        <div className="flex items-center gap-2">
                          <MessageCircle
                            className="cursor-pointer hover:scale-110"
                            onClick={() => {
                              // console.log(item._id);
                            }}
                          />
                          <span className="font-medium">{item.comments}</span>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="w-250 rounded-[5px] p-0 [&>button]:hidden">
                        <PostDetail id={item._id} />
                      </DialogContent>
                    </Dialog>
                    <Send className="cursor-pointer hover:scale-110" />
                  </div>
                  <Bookmark
                    onClick={handleFav}
                    className={`cursor-pointer hover:scale-110 ${
                      fav ? "text-black fill-black" : "text-black"
                    }`}
                  />
                </div>
                <div className="ts-post-des text-[13px] px-2">
                  <Dialog>
                    <DialogTrigger>
                      <p className="font-medium cursor-pointer">
                        {item.likes} lượt thích
                      </p>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl w-150 p-0 -mt-20">
                      <DialogDescription className="text-center py-5 border-b active:bg-gray-200 cursor-pointer select-none text-[16px] font-medium rounded-t-3xl">
                        Lượt thích
                      </DialogDescription>
                      <DialogHeader className="pt-0 pb-3 px-5 flex flex-col gap-3">
                        <div className="flex items-center space-x-4">
                          <Skeleton className="h-12 w-12 rounded-full" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-52.5" />
                            <Skeleton className="h-4 w-40" />
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Skeleton className="h-12 w-12 rounded-full" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-52.5" />
                            <Skeleton className="h-4 w-40" />
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Skeleton className="h-12 w-12 rounded-full" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-52.5" />
                            <Skeleton className="h-4 w-40" />
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Skeleton className="h-12 w-12 rounded-full" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-52.5" />
                            <Skeleton className="h-4 w-40" />
                          </div>
                        </div>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>
                  <div className="flex gap-3">
                    <p className="font-medium">{item.userId.username}</p>
                    <p>{item.caption}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* POSTS */}
      </div>
      {/* End Posts Sections */}
      <div className="ts-relationship-section w-[30%]">
        <div className="ts-user mt-5 flex items-center justify-between">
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
          <a
            href="#"
            className="text-blue-700 font-medium hover:underline text-[12px] justify-between"
          >
            Chuyển
          </a>
        </div>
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
