import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Ellipsis,
  User,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PostDetail from "@/components/PostDetail";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/stores/store";
import {
  fetchLikePosts,
  fetchUnLikePosts,
  fetchSavePosts,
  fetchUnSavePosts,
} from "@/middlewares/postsMiddleware";
import { fetchOtherUserInfo } from "@/middlewares/userInfoMiddleware";

interface PostItemProps {
  item: any;
  accessToken: string;
}

const PostItem = ({ item, accessToken }: PostItemProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const userId = item?.userId?._id;
  if (!userId) return null;

  const user = useSelector((state: RootState) => {
    // console.log(state);

    return state.userInfo.byId[userId];
  });

  const [liked, setLiked] = useState<boolean>(
    () => localStorage.getItem(`postLiked_${userId}_${item._id}`) === "true",
  );

  const [likeQuantity, setLikeQuantity] = useState<number>(item.likes);
  const [commentQuantity] = useState<number>(item.comments);

  const [fav, setFav] = useState<boolean>(
    () => localStorage.getItem(`postFav_${userId}_${item._id}`) === "true",
  );

  const handleLike = async () => {
    if (!accessToken) return;

    const key = `postLiked_${userId}_${item._id}`;
    const prev = liked;

    setLiked(!prev);
    setLikeQuantity((q) => (prev ? q - 1 : q + 1));

    try {
      await dispatch(
        prev
          ? fetchUnLikePosts({ accessToken, postId: item._id })
          : fetchLikePosts({ accessToken, postId: item._id }),
      ).unwrap();

      localStorage.setItem(key, String(!prev));
    } catch {
      setLiked(prev);
      setLikeQuantity((q) => (prev ? q + 1 : q - 1));
    }
  };

  const handleFav = async () => {
    if (!accessToken) return;

    const key = `postFav_${userId}_${item._id}`;
    const prev = fav;

    setFav(!prev);

    try {
      await dispatch(
        prev
          ? fetchUnSavePosts({ accessToken, postId: item._id })
          : fetchSavePosts({ accessToken, postId: item._id }),
      ).unwrap();

      localStorage.setItem(key, String(!prev));
      toast.success(prev ? "Đã bỏ lưu" : "Đã lưu bài viết");
    } catch {
      setFav(prev);
    }
  };

  useEffect(() => {
    if (user) return;

    dispatch(
      fetchOtherUserInfo({
        userId,
        accessToken,
      }),
    );
  }, [dispatch, userId, accessToken, user]);

  return (
    <div className="ts-post" id={item._id}>
      <div className="ts-post" id={item._id}>
        <div className="ts-post-avt flex items-center justify-between">
          <NavLink
            to={`/other-user-info/${userId}`}
            className="flex items-center gap-3"
          >
            <Avatar className="w-8 h-8 border border-black ml-1">
              {user?.profilePicture && (
                <AvatarImage
                  src={`${import.meta.env.VITE_BASE_URL}${user.profilePicture}`}
                />
              )}
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
            <p className="font-medium text-[13px]">{item?.userId?.username}</p>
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
        <div className="ts-post-pic relative h-100 bg-black my-3 rounded-[5px] overflow-hidden">
          {item.image ? (
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src={`${import.meta.env.VITE_BASE_URL}${item.image}`}
              alt=""
            />
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`${import.meta.env.VITE_BASE_URL}${item.video}`}
              // allow="autoplay; fullscreen"
              allowFullScreen
            />
          )}
        </div>
        <div className="ts-post-action flex justify-between w-full px-2 pb-2">
          <div className="flex gap-3">
            <div className="flex items-center gap-2">
              <Heart
                onClick={() => {
                  handleLike();
                }}
                className={`cursor-pointer hover:scale-110 ${
                  liked ? "text-red-500 fill-red-500" : "text-black"
                }`}
              />
              <span className="font-medium">{likeQuantity}</span>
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
                  <span className="font-medium">{commentQuantity}</span>
                </div>
              </DialogTrigger>
              <DialogContent className="w-250 rounded-[5px] p-0 [&>button]:hidden">
                <PostDetail id={item._id} />
              </DialogContent>
            </Dialog>
            <Send className="cursor-pointer hover:scale-110" />
          </div>
          <Bookmark
            onClick={() => {
              handleFav();
            }}
            className={`cursor-pointer hover:scale-110 ${
              fav ? "text-black fill-black" : "text-black"
            }`}
          />
        </div>
        <div className="ts-post-des text-[13px] px-2">
          <Dialog>
            <DialogTrigger>
              <p className="font-medium cursor-pointer">
                {likeQuantity} lượt thích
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
            <p className="font-medium">{item?.userId?.username}</p>
            <p>{item.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
