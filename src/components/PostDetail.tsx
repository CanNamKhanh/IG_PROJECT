import {
  ArrowLeft,
  Bookmark,
  Ellipsis,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Smile,
  User,
  UserPlus,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import {
  fetchCreateComment,
  fetchDeleteComment,
  fetchDeletePosts,
  fetchLikePosts,
  fetchSavePosts,
  fetchUnLikePosts,
  fetchUnSavePosts,
  fetchUpdatePosts,
} from "@/middlewares/postsMiddleware";
import { toast } from "sonner";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  updateCaption: z
    .string()
    .min(10, { message: "Tiêu đề phải chứa ít nhất 10 ký tự" })
    .or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

function PostDetail({ id }: { id: string }) {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });
  const bioValue = watch("updateCaption") || "";

  const [openUpdateBox, setOpenUpdateBox] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    if (!id) return;
    dispatch(fetchPostDetail(id));
  }, [id]);

  const postDetail = useSelector((state: RootState) => {
    console.log(state.postsDetail);
    return state.postsDetail;
  });

  const item = postDetail?.info?.data;

  useEffect(() => {
    if (!item) return;

    const likeKey = `postLiked_${item.userId._id}_${id}`;
    const favKey = `postFav_${item.userId._id}_${id}`;

    setLiked(localStorage.getItem(likeKey) === "true");
    setFav(localStorage.getItem(favKey) === "true");
    setLikeQuantity(item.likes);
    setCommentQuantity(item.totalComments);
  }, [item]);

  const [liked, setLiked] = useState<boolean>(() => {
    return (
      localStorage.getItem(`postLiked_${item?.userId?._id}_${item?._id}`) ===
      "true"
    );
  });
  const [likeQuantity, setLikeQuantity] = useState<number>(
    postDetail?.info?.data?.likes,
  );
  const [commentQuantity, setCommentQuantity] = useState<number>(
    postDetail?.info?.data?.totalComments,
  );
  const [fav, setFav] = useState<boolean>(() => {
    return (
      localStorage.getItem(`postFav_${item?.userId?._id}_${item?._id}`) ===
      "true"
    );
  });

  const handleLike = async () => {
    if (!accessToken || !item.userId._id) return;

    const key = `postLiked_${item.userId._id}_${id}`;
    const prev = liked;

    setLiked(!prev);
    setLikeQuantity((q) => (prev ? q - 1 : q + 1));

    try {
      if (!prev) {
        await dispatch(fetchLikePosts({ accessToken, postId: id })).unwrap();
        localStorage.setItem(key, "true");
      } else {
        await dispatch(fetchUnLikePosts({ accessToken, postId: id })).unwrap();
        localStorage.setItem(key, "false");
      }
    } catch {
      setLiked(prev);
      setLikeQuantity((q) => (prev ? q + 1 : q - 1));
    }
  };

  const handleFav = async () => {
    if (!accessToken) return;

    const key = `postFav_${item.userId._id}_${id}`;
    const prev = fav;

    setFav(!prev);

    try {
      if (!fav) {
        await dispatch(fetchSavePosts({ accessToken, postId: id })).unwrap();
        localStorage.setItem(key, "true");
        toast.success("Đã lưu bài viết");
      } else {
        await dispatch(fetchUnSavePosts({ accessToken, postId: id })).unwrap();
        localStorage.setItem(key, "false");
        toast.success("Đã xóa bài viết khỏi danh sách lưu");
      }
    } catch (err) {
      setFav(prev);
      console.log(err);
    }
  };

  const userMap = useSelector((state: RootState) => state.userInfo.byId);

  const authInfo = useSelector((state: RootState) => {
    // console.log(state);
    return state.auth;
  });

  const postUser = userMap[postDetail?.info?.data?.userId?._id];

  const checkIsAuthPosts = () => {
    const authId = authInfo?.info?.data?._id;
    const postUserId = postDetail?.info?.data?.userId?._id;
    if (authId === postUserId) {
      return true;
    } else {
      return false;
    }
  };

  const accessToken = localStorage.getItem("access_token");

  const handleDeletePost = async (postId: string) => {
    if (!accessToken) return;

    try {
      await dispatch(fetchDeletePosts({ accessToken, postId })).unwrap();

      toast.success("Đã xóa bài viết thành công");
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      toast.error("Xóa bài viết thất bại");
    }
  };

  const handleUpdatePost = async (data: FormData) => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;

    const postId = postDetail?.info?.data?._id;
    if (!postId) return;

    try {
      const res = await dispatch(
        fetchUpdatePosts({
          accessToken,
          postId,
          updateCaption: data.updateCaption,
        }),
      ).unwrap();

      if (res) {
        toast.success("Cập nhật thành công");
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      }

      setOpenUpdateBox(false);
    } catch (err) {
      toast.error("Đã xảy ra lỗi, vui lòng kiểm tra lại sau!");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;

    const postId = postDetail?.info?.data?._id;
    if (!postId) return;

    try {
      const res = await dispatch(
        fetchDeleteComment({ accessToken, postId, commentId }),
      ).unwrap();
      if (res) {
        toast.success("Xóa bình luận thành công");
        dispatch(fetchPostDetail(postId));
      }
    } catch (err) {
      toast.error("Đã xảy ra lỗi, vui lòng kiểm tra lại sau!");
    }
  };

  const handleCreateComment = async (content: string) => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;

    const postId = postDetail?.info?.data?._id;
    if (!postId) return;

    try {
      const res = await dispatch(
        fetchCreateComment({ accessToken, postId, content }),
      ).unwrap();
      if (res) {
        toast.success("Cập nhật thành công");
        dispatch(fetchPostDetail(postId));
      }
    } catch (err) {
      toast.error("Đã xảy ra lỗi, vui lòng kiểm tra lại sau!");
    }
  };

  const userInfo = useSelector((state: RootState) => {
    // console.log(state.auth);
    return state.auth;
  });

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
              <DialogContent
                className={cn(
                  "[&>button]:hidden p-0 rounded-3xl bg-white",
                  openUpdateBox ? "w-225" : "w-110",
                )}
              >
                {checkIsAuthPosts() ? (
                  <DialogHeader className="gap-0">
                    {!openUpdateBox ? (
                      <>
                        <div
                          onClick={() =>
                            handleDeletePost(postDetail?.info?.data?._id)
                          }
                          className="text-red-500 font-medium text-center py-3 border-b cursor-pointer"
                        >
                          Xóa
                        </div>

                        <div
                          onClick={() => setOpenUpdateBox(true)}
                          className="text-center py-3 border-b cursor-pointer"
                        >
                          Chỉnh sửa
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Ẩn số lượt thích với những người khác
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Tắt tính năng bình luận
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Đi đến bài viết
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Chia sẻ lên
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Sao chép liên kết
                        </div>

                        <div className="text-center py-3 border-b cursor-pointer">
                          Giới thiệu về tài khoản này
                        </div>
                      </>
                    ) : (
                      <>
                        <form
                          action=""
                          onSubmit={handleSubmit(handleUpdatePost)}
                        >
                          <DialogTitle className="border flex text-black font-medium bg-white rounded-t-3xl px-5 text-center py-3 justify-between items-center">
                            <ArrowLeft
                              onClick={() => setOpenUpdateBox(false)}
                              className="cursor-pointer hover:scale-110"
                            />
                            <div className="text-[16px]">
                              Chỉnh sửa thông tin
                            </div>
                            <button
                              type="submit"
                              className="text-blue-700 text-[14px] cursor-pointer"
                            >
                              Xong
                            </button>
                          </DialogTitle>
                          <div className="h-105 w-full flex justify-center items-center flex-col gap-5 relative bg-white mx-auto">
                            <div className="flex justify-between w-full h-full">
                              {postDetail?.info?.data?.image ? (
                                <img
                                  className="max-h-150 w-130 object-contain"
                                  src={`${import.meta.env.VITE_BASE_URL}${postDetail?.info?.data?.image}`}
                                  alt=""
                                />
                              ) : (
                                <iframe
                                  className="max-h-150 object-contain border"
                                  src={`${import.meta.env.VITE_BASE_URL}${postDetail?.info?.data?.video}`}
                                />
                              )}
                              <div className="ts-post-des-box flex-1 flex flex-col border-l overflow-y-scroll">
                                <div>
                                  {/* Header */}
                                  <div className="flex items-center gap-3 px-4 py-3">
                                    <Avatar className="w-8 h-8 border rounded-full overflow-hidden">
                                      <AvatarImage
                                        src={`${import.meta.env.VITE_BASE_URL}${userInfo?.info?.data?.profilePicture}`}
                                        className="object-cover"
                                      />
                                      <AvatarFallback>
                                        <User className="w-4 h-4" />
                                      </AvatarFallback>
                                    </Avatar>

                                    <span className="text-sm font-semibold text-black">
                                      {userInfo?.info?.data?.username}
                                    </span>
                                  </div>

                                  {/* Textarea */}
                                  <div className=" px-4 overflow-y-auto">
                                    <textarea
                                      maxLength={2200}
                                      {...register("updateCaption")}
                                      placeholder="Viết chú thích..."
                                      defaultValue={
                                        postDetail?.info?.data?.caption
                                      }
                                      onKeyDown={(e) => e.stopPropagation()}
                                      className="w-full resize-none h-35 text-sm text-black leading-relaxed outline-none border-none placeholder:text-gray-400"
                                    />
                                    {errors?.updateCaption?.message && (
                                      <span className="text-red-500 text-[12px]">
                                        {errors.updateCaption.message}
                                      </span>
                                    )}
                                  </div>

                                  {/* Footer */}
                                  <div className="flex items-center justify-between px-4 py-2 border-b">
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <button className="text-gray-500 hover:text-black">
                                          <Smile className="w-5 h-5 cursor-pointer" />
                                        </button>
                                      </DropdownMenuTrigger>

                                      <DropdownMenuContent align="start">
                                        <EmojiPicker />
                                      </DropdownMenuContent>

                                      <span className="text-xs text-gray-400">
                                        {bioValue.length}/2200
                                      </span>
                                    </DropdownMenu>
                                  </div>
                                </div>

                                <div className="flex justify-between items-center w-[95%] mx-auto mb-2 mt-1">
                                  <Input
                                    placeholder="Thêm vị trí"
                                    className="border-none shadow-none outline-none focus:border-none focus-visible:outline-none focus-visible:ring-0 focus:ring-0 focus:outline-none"
                                  ></Input>
                                  <MapPin />
                                </div>

                                <div className="flex justify-between items-center w-[95%] mx-auto">
                                  <Input
                                    placeholder="Thêm cộng tác viên"
                                    className="border-none shadow-none outline-none focus:border-none focus-visible:outline-none focus-visible:ring-0 focus:ring-0 focus:outline-none"
                                  ></Input>
                                  <UserPlus />
                                </div>

                                <Accordion
                                  type="multiple"
                                  className="w-[89%] mx-auto mr-5 mt-1"
                                >
                                  {/* Trợ năng */}
                                  <AccordionItem
                                    value="accessibility"
                                    className="border-none"
                                  >
                                    <AccordionTrigger className="text-base py-2.5 font-normal cursor-pointer text-black hover:no-underline">
                                      Trợ năng
                                    </AccordionTrigger>

                                    <AccordionContent className="text-sm text-gray-500">
                                      Cài đặt trợ năng cho bài viết
                                    </AccordionContent>
                                  </AccordionItem>
                                </Accordion>
                              </div>
                            </div>
                          </div>
                        </form>
                      </>
                    )}
                  </DialogHeader>
                ) : (
                  <DialogHeader className="gap-0">
                    <div className="text-red-500 font-medium text-center py-3 border-b cursor-pointer">
                      Báo cáo
                    </div>

                    <div className="text-center py-3 border-b cursor-pointer">
                      Không quan tâm
                    </div>

                    <div className="text-center py-3 border-b cursor-pointer">
                      Chia sẻ lên...
                    </div>

                    <div className="text-center py-3 border-b cursor-pointer">
                      Sao chép liên kết
                    </div>

                    <div className="text-center py-3 border-b cursor-pointer">
                      Nhúng
                    </div>

                    <div className="text-center py-3 border-b cursor-pointer">
                      Giới thiệu về tài khoản này
                    </div>
                  </DialogHeader>
                )}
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
              console.log(item);

              const commentUser = userMap[item.user._id];

              return (
                <div
                  className="flex ml-1 justify-between items-center gap-3"
                  key={id}
                >
                  <div className="flex items-center gap-3">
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
                  {checkIsAuthPosts() && (
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Ellipsis className="cursor-pointer hover:scale-110" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="border bg-white rounded-xl">
                        <div className="cursor-pointer px-3 py-1">
                          Chỉnh sửa
                        </div>
                        <Separator />
                        <div
                          className="cursor-pointer px-3 py-1"
                          onClick={() => handleDeleteComment(item?._id)}
                        >
                          Xóa
                        </div>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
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
                <Heart
                  onClick={handleLike}
                  className={`cursor-pointer hover:scale-110 ${
                    liked ? "text-red-500 fill-red-500" : "text-black"
                  }`}
                />
                <span>{likeQuantity}</span>
              </div>
              <div className="flex gap-1 items-center">
                <MessageCircle className="cursor-pointer hover:scale-110" />
                <span>{commentQuantity}</span>
              </div>
              <Send className="cursor-pointer hover:scale-110" />
            </div>
            <Bookmark
              onClick={handleFav}
              className={`cursor-pointer hover:scale-110 ${
                fav ? "text-black fill-black" : "text-black"
              }`}
            />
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
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget.value.trim()) {
                  e.preventDefault();
                  handleCreateComment(e.currentTarget.value);
                  e.currentTarget.value = "";
                }
              }}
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
