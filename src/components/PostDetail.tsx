import {
  Bookmark,
  Ellipsis,
  Heart,
  MessageCircle,
  Send,
  Smile,
  User,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@radix-ui/react-dialog";
import EmojiPicker from "emoji-picker-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/stores/store";
import { fetchPostDetail } from "@/middlewares/postDetailMiddleware";
import { useEffect, useState } from "react";
import { Spinner } from "./ui/spinner";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { fetchOtherUserInfo } from "@/middlewares/userInfoMiddleware";
import { useRef } from "react";

function PostDetail({ id }: { id: string }) {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    if (!id) return;
    dispatch(fetchPostDetail(id));
  }, [id]);

  const postDetail = useSelector((state: RootState) => {
    // console.log(state.postsDetail);
    return state.postsDetail;
  });

  // useEffect(() => {
  //   const accessToken = localStorage.getItem("access_token");
  //   const userId = postDetail?.info?.data?.userId?._id;

  //   if (!accessToken || !userId) return;
  //   if (fetchedUserIds.current.has(userId)) return;

  //   fetchedUserIds.current.add(userId);
  //   dispatch(fetchOtherUserInfo({ userId, accessToken }));
  // }, [postDetail?.info?.data?.userId?._id]);

  // useEffect(() => {
  //   const accessToken = localStorage.getItem("access_token");
  //   if (!accessToken) return;

  //   const comments = postDetail?.info?.data?.comments;
  //   if (!comments?.length) return;

  //   comments.forEach((c: any) => {
  //     const userId = c.user?._id;
  //     if (!userId) return;
  //     if (fetchedUserIds.current.has(userId)) return;

  //     fetchedUserIds.current.add(userId);
  //     dispatch(fetchOtherUserInfo({ userId, accessToken }));
  //   });
  // }, [postDetail?.info?.data?.comments]);

  const userMap = useSelector((state: RootState) => state.userInfo.byId);

  const authInfo = useSelector((state: RootState) => {
    // console.log(state);
    return state.auth;
  });

  const postUser = userMap[postDetail?.info?.data?.userId?._id];

  if (postDetail.loading === true)
    return (
      <>
        <div className="py-73">
          <Spinner className="scale-200 mx-auto" />
        </div>
      </>
    );

  return (
    <div className="mx-auto border rounded-[5px] flex h-150 w-full">
      <div className="w-[57%] flex rounded-[5px] items-center border">
        {postDetail?.info?.data?.image ? (
          <img
            className="w-full max-h-150 object-contain border "
            src={`${import.meta.env.VITE_BASE_URL}${postDetail?.info?.data?.image}`}
            alt=""
          />
        ) : (
          <iframe
            className="max-h-150 w-full object-contain border"
            src={`${import.meta.env.VITE_BASE_URL}${postDetail?.info?.data?.video}`}
          />
        )}
        {/* End Post Pic */}
      </div>
      <div className="ts-post-inf flex-1 flex flex-col justify-between">
        <div>
          <div className="ts-post-header p-3 flex items-center justify-between relative">
            <div className="ts-user-inf flex items-center gap-3">
              <div className="ts-user-avt">
                <Avatar className="w-8 h-8 border border-black ml-1">
                  {postUser?.profilePicture ? (
                    <AvatarImage
                      src={`${import.meta.env.VITE_BASE_URL}${postUser.profilePicture}`}
                    />
                  ) : (
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  )}
                </Avatar>
              </div>
              <p className="font-medium text-[13px]">
                {postDetail?.info?.data?.userId.username}
              </p>
            </div>
            <Dialog>
              <DialogTrigger>
                <Ellipsis className="cursor-pointer hover:scale-110" />
              </DialogTrigger>
              <DialogContent className="[&>button]:hidden rounded-3xl w-110 p-0">
                <DialogHeader className="gap-0">
                  <div className="text-red-500 font-medium text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-3xl">
                    Báo cáo
                  </div>
                  <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                    Không quan tâm
                  </div>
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
          {/* End Post Header */}
          <Separator />
          <div className="ts-post-cmts-box p-3 flex flex-col gap-6 h-96 overflow-y-scroll">
            <div className="ts-user-cmt flex items-center gap-3">
              <div className="ts-user-avt">
                <Avatar className="w-8 h-8 ml-1 border border-black">
                  {postUser?.profilePicture ? (
                    <AvatarImage
                      src={`${import.meta.env.VITE_BASE_URL}${postUser.profilePicture}`}
                    />
                  ) : (
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  )}
                </Avatar>
              </div>
              <div>
                <p className="font-medium text-[13px]">
                  {postDetail?.info?.data?.userId.username}
                </p>
                <p className="text-[14px]">{postDetail?.info?.data?.caption}</p>
              </div>
            </div>
            {postDetail?.info?.data?.comments.map((item: any) => {
              const commentUser = userMap[item.user._id];

              return (
                <div className="flex items-center gap-3" key={item._id}>
                  <Avatar className="w-8 h-8">
                    {commentUser?.profilePicture ? (
                      <AvatarImage
                        src={`${import.meta.env.VITE_BASE_URL}${commentUser.profilePicture}`}
                      />
                    ) : (
                      <AvatarFallback>
                        <User />
                      </AvatarFallback>
                    )}
                  </Avatar>

                  <div>
                    <p className="font-medium text-[13px]">
                      {commentUser?.username || item.user.username}
                    </p>
                    <p className="text-[14px]">{item.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* End Post CMTS Box */}
        </div>
        <Separator />
        <div className="ts-post-footer p-3 flex flex-col gap-2">
          <div className="ts-post-interact flex justify-between w-full">
            <div className="flex gap-3">
              <div className="flex gap-1 items-center">
                <Heart className="cursor-pointer hover:scale-110" />
                <span>{postDetail?.info?.data?.likes}</span>
              </div>
              <div className="flex gap-1 items-center">
                <MessageCircle className="cursor-pointer hover:scale-110" />
                <span>{postDetail?.info?.data?.totalComments}</span>
              </div>
              <Send className="cursor-pointer hover:scale-110" />
            </div>
            <Bookmark className="cursor-pointer hover:scale-110" />
          </div>
          {/* End Post Interact */}
          <div>
            <p className="font-medium text-[14px]">
              {postDetail?.info?.data?.likes} lượt thích
            </p>
            <p className="text-gray-500 text-[14px]">5 ngày trước</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-full cursor-pointer flex items-center">
              <Avatar className="w-8 h-8 ml-1 border border-black">
                {authInfo.info?.data?.profilePicture && (
                  <AvatarImage
                    src={`${import.meta.env.VITE_BASE_URL}${authInfo.info.data.profilePicture}`}
                  />
                )}
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
            </div>
            <input
              placeholder="Bình luận..."
              className="outline-none border-none shadow-none flex-1 mx-3"
            />
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Smile className="cursor-pointer" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <EmojiPicker />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
      {/* End Post Inf */}
    </div>
  );
}

export default PostDetail;
