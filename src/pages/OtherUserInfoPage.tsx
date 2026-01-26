import Footer from "@/components/Footer";
import PostDetail from "@/components/PostDetail";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchCreateConversation } from "@/middlewares/conversationsMiddleware";
import {
  fetchFollowUser,
  fetchGetFollowerUser,
  fetchGetFollowingUser,
  fetchOtherUserInfo,
  fetchUnFollowUser,
  fetchUserPosts,
} from "@/middlewares/userInfoMiddleware";
import type { AppDispatch, RootState } from "@/stores/store";
import {
  AtSign,
  Calendar,
  ContactRound,
  Ellipsis,
  Grid3x3,
  Heart,
  MapPin,
  MessageCircle,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";

function OtherUserInfoPage() {
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const userId = useLocation().pathname.split("/").at(-1);
  if (!userId) return;
  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) return;

  useEffect(() => {
    dispatch(fetchOtherUserInfo({ userId, accessToken }));
    dispatch(fetchUserPosts({ userId, accessToken }));
  }, [dispatch, userId, accessToken]);

  const user = useSelector((state: any) => {
    return state.userInfo.byId[userId];
  });

  useEffect(() => {
    if (user) {
      setIsFollowing(user.isFollowing);
    }
  }, [user]);

  const userPosts = useSelector((state: any) => state.userInfo.posts);
  // console.log(userPosts);

  const loading = useSelector(
    (state: any) => state.userInfo.loadingById[userId],
  );

  useEffect(() => {
    dispatch(fetchGetFollowerUser({ userId }));
    dispatch(fetchGetFollowingUser({ userId }));
  }, []);

  const follower = useSelector((state: RootState) => {
    // console.log(state.userInfo.follower);
    return state.userInfo.follower;
  });
  const following = useSelector((state: RootState) => {
    // console.log(state.userInfo.following);
    return state.userInfo.following;
  });

  if (loading)
    return (
      <>
        <Spinner className="scale-200 mt-80" />
      </>
    );

  return (
    <div>
      <div className="py-10 px-17 absolute left-70 h-screen overflow-y-scroll w-[81%]">
        <div className="flex flex-col gap-10">
          <div className="ml-15 ts-user-info px-17 flex gap-20">
            <div className="ts-user-avt">
              <Avatar className="w-40 h-40 border">
                {user?.profilePicture && (
                  <AvatarImage
                    src={`${import.meta.env.VITE_BASE_URL}${user?.profilePicture}`}
                  />
                )}
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
            </div>
            {/* End User Avt */}
            <div className="ts-user-info">
              <div className="ts-info-line-1 flex gap-5">
                <div className="ts-user-name">
                  <Dialog>
                    <DialogTrigger className="cursor-pointer text-[22px]">
                      {user?.username}
                    </DialogTrigger>
                    <DialogContent className="[&>button]:hidden rounded-3xl w-150 p-0">
                      <DialogDescription className="text-center py-2 border-b active:bg-gray-200 cursor-pointer select-none text-[16px] font-medium rounded-t-3xl">
                        Giới thiệu về tải khoản của bạn
                      </DialogDescription>
                      <DialogHeader className="gap-0">
                        <div className="flex flex-col items-center gap-4">
                          <div className="text-blue-500 font-bold text-center pt-3 active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-none">
                            <Avatar className="w-20 h-20">
                              <AvatarImage
                                src={`${import.meta.env.VITE_BASE_URL}${user?.profilePicture}`}
                              />
                              <AvatarFallback>
                                <User />
                              </AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="font-bold">{user?.username}</div>
                          <div className="text-gray-500 text-center py-3 w-[95%] -mt-4 active:bg-gray-200 cursor-pointer select-none text-[12px] rounded-t-none">
                            Để góp phần xây dựng một cộng đồng trung thực, chúng
                            tôi hiển thị thông tin về các tài khoản trên
                            Instagram.
                            <a
                              href="https://help.instagram.com/697961817256175"
                              className="text-blue-900 text-[13px]"
                            >
                              Xem tại sao thông tin này quan trọng.
                            </a>
                          </div>
                        </div>
                        <div className="px-3 mt-5 border-b">
                          <div className="flex gap-3 p-1 items-center mb-3">
                            <Calendar size={30} />
                            <div className="flex flex-col">
                              <p>Ngày tham gia</p>
                              <p className="text-gray-500">Tháng 8 năm 2020</p>
                            </div>
                          </div>
                          <div className="flex gap-3 justify-between w-full cursor-pointer items-center hover:bg-white p-0 mb-2">
                            <div className="flex gap-3 items-center jus">
                              <MapPin size={30} />
                              <div className="flex flex-col items-start">
                                <p>Vị trí của tài khoản</p>
                                <p className="text-gray-500">Việt Nam</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogHeader>
                      <div className="flex justify-center w-full cursor-pointer">
                        <DialogClose asChild>
                          <Button className="-mt-4 cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white w-full rounded-b-3xl rounded-t-none h-11">
                            Đóng
                          </Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                {/* End Username */}
                <div className="flex gap-2">
                  {isFollowing ? (
                    <>
                      <Dialog>
                        <DialogTrigger>
                          <Button className="text-black bg-gray-200 hover:bg-gray-300 cursor-pointer">
                            Đang theo dõi
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="[&>button]:hidden rounded-3xl w-140 p-0">
                          <DialogHeader className="gap-0">
                            <div
                              onClick={() => {
                                setIsFollowing(false);
                                dispatch(
                                  fetchUnFollowUser({ userId, accessToken }),
                                );
                              }}
                              className="text-center font-bold text-red-500 py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-3xl"
                            >
                              Bỏ theo dõi
                            </div>
                          </DialogHeader>
                          <div className="flex justify-center w-full cursor-pointer">
                            <DialogClose asChild>
                              <Button className="cursor-pointer font-normal bg-white text-black active:bg-gray-200 hover:bg-white w-full rounded-b-3xl rounded-t-none -mt-4 h-11">
                                Hủy
                              </Button>
                            </DialogClose>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button
                        asChild
                        className="text-black bg-gray-200 hover:bg-gray-300 cursor-pointer"
                      >
                        <NavLink
                          onClick={() =>
                            dispatch(
                              fetchCreateConversation({ userId, accessToken }),
                            )
                          }
                          to={"/message"}
                        >
                          Nhắn tin
                        </NavLink>
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="ts-follow-btn">
                        <Button
                          onClick={() => {
                            setIsFollowing(true);
                            dispatch(fetchFollowUser({ userId, accessToken }));
                          }}
                          className="bg-blue-700 hover:bg-blue-800 text-white cursor-pointer "
                        >
                          Theo dõi
                        </Button>
                      </div>
                    </>
                  )}
                  <Dialog>
                    <DialogTrigger>
                      <Ellipsis className="cursor-pointer hover:scale-110" />
                    </DialogTrigger>
                    <DialogContent className="[&>button]:hidden rounded-3xl w-140 p-0">
                      <DialogHeader className="gap-0">
                        <div className="text-center font-bold text-red-500 py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-3xl">
                          Chặn
                        </div>
                        <div className="text-center font-bold text-red-500 py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Hạn chế
                        </div>
                        <div className="text-center font-bold text-red-500 py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Báo cáo
                        </div>
                        <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                          Chia sẻ lên
                        </div>
                        <div className="text-center py-3 border-b active:bg-gray-200 select-none text-[14px] cursor-pointer">
                          Giới thiệu về tài khoản này
                        </div>
                      </DialogHeader>
                      <div className="flex justify-center w-full cursor-pointer">
                        <DialogClose asChild>
                          <Button className="cursor-pointer font-normal bg-white text-black active:bg-gray-200 hover:bg-white w-full rounded-b-3xl rounded-t-none -mt-4 h-11">
                            Hủy
                          </Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              {/* End Info Line 1 */}
              <div className="ts-info-line-2 flex gap-5 py-5">
                <p>
                  <span className="font-medium">1</span> bài viết
                </p>
                <Dialog>
                  <DialogTrigger className="cursor-pointer">
                    <span className="font-bold">{user?.followersCount}</span>{" "}
                    người theo dõi
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl w-140 h-100 flex flex-col">
                    <DialogTitle className="text-center font-medium">
                      Người theo dõi
                    </DialogTitle>
                    <Separator />
                    <Command>
                      <CommandInput placeholder="Type a command or search..." />
                      <CommandList className="mt-2">
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Suggestions">
                          {follower?.data?.followers.map((item: any) => (
                            <CommandItem>
                              {item?._id && (
                                <NavLink
                                  to={`/other-user-info/${item._id}`}
                                  className="flex items-center justify-between cursor-pointer w-full"
                                  key={item._id}
                                >
                                  <div className="flex items-center gap-4">
                                    <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                                      <AvatarImage
                                        src={`${import.meta.env.VITE_BASE_URL}${item?.profilePicture}`}
                                        className="object-cover"
                                      />
                                      <AvatarFallback>
                                        <User />
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col">
                                      <span className="font-medium">
                                        {item?.username}
                                      </span>
                                      <span className="text-gray-500">
                                        {item?.fullName}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="text-blue-700 font-medium hover:underline text-[12px] justify-between">
                                    Theo dõi
                                  </div>
                                </NavLink>
                              )}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                        <CommandSeparator />
                      </CommandList>
                    </Command>
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger className="cursor-pointer">
                    Đang theo dõi{" "}
                    <span className="font-bold">{user?.followingCount}</span>{" "}
                    người dùng
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl w-140 h-100 flex flex-col">
                    <DialogTitle className="text-center font-medium">
                      Đang theo dõi
                    </DialogTitle>
                    <Separator />
                    <Command>
                      <CommandInput placeholder="Type a command or search..." />
                      <CommandList className="mt-2">
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Suggestions">
                          {following?.data?.following.map((item: any) => (
                            <CommandItem>
                              {item?._id && (
                                <NavLink
                                  to={`/other-user-info/${item._id}`}
                                  className="flex items-center justify-between cursor-pointer w-full"
                                  key={item._id}
                                >
                                  <div className="flex items-center gap-4">
                                    <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                                      <AvatarImage
                                        src={`${import.meta.env.VITE_BASE_URL}${item?.profilePicture}`}
                                        className="object-cover"
                                      />
                                      <AvatarFallback>
                                        <User />
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col">
                                      <span className="font-medium">
                                        {item?.username}
                                      </span>
                                      <span className="text-gray-500">
                                        {item?.fullName}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="text-blue-700 font-medium hover:underline text-[12px] justify-between">
                                    Theo dõi
                                  </div>
                                </NavLink>
                              )}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                        <CommandSeparator />
                      </CommandList>
                    </Command>
                  </DialogContent>
                </Dialog>
              </div>
              {/* End Info Line 2 */}
              <div className="ts-info-line-3 flex flex-col gap-1">
                <p className="font-medium">{user?.fullName}</p>
                <Button className="w-fit bg-gray-200 hover:bg-gray-300 text-black rounded-full cursor-pointer h-6">
                  <AtSign size={15} />
                  <span className="text-[12px]">{user?.username}</span>
                </Button>
              </div>
              {/* End Info Line 3 */}
            </div>
            {/* End Info Line */}
          </div>
        </div>

        {/* End User Info */}
        <div className="ts-user-posts ml-22 w-[86%] mt-15">
          <Tabs defaultValue="posts-list" className="w-full">
            <TabsList className="border-b rounded-none">
              <TabsTrigger
                className="flex justify-center items-center hover:bg-white text-gray-500 data-[state=active]:text-black"
                value="posts-list"
              >
                <Grid3x3 />
              </TabsTrigger>

              <TabsTrigger
                className="flex justify-center items-center hover:bg-white text-gray-500 data-[state=active]:text-black"
                value="post-have-user-face"
              >
                <ContactRound />
              </TabsTrigger>
            </TabsList>
            <TabsContent
              value="posts-list"
              className="flex flex-wrap items-start gap-1"
            >
              {userPosts?.data?.posts.map((item: any) => (
                <Dialog key={item._id}>
                  <DialogTrigger>
                    {item.image ? (
                      <div
                        onClick={() => {
                          console.log(item._id);
                          setSelectedPostId(item._id);
                          setOpen(true);
                        }}
                        className="relative cursor-pointer border"
                      >
                        <div className="ts-overlay absolute w-full h-full bg-black opacity-0 hover:opacity-70 flex justify-center gap-10">
                          <div className="flex items-center gap-1">
                            <Heart fill="white" />
                            <span className="text-white font-bold">
                              {item.likes}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle fill="white" />
                            <span className="text-white font-bold">
                              {item.comments}
                            </span>
                          </div>
                        </div>
                        <img
                          className="w-77 h-100 object-contain"
                          src={`${import.meta.env.VITE_BASE_URL}${item.image}`}
                          alt=""
                        />
                      </div>
                    ) : (
                      <div
                        onClick={() => {
                          console.log(item._id);
                          setSelectedPostId(item._id);
                          setOpen(true);
                        }}
                        className="relative cursor-pointer border"
                      >
                        <div className="ts-overlay absolute w-full h-full bg-black opacity-0 hover:opacity-70 flex justify-center gap-10">
                          <div className="flex items-center gap-1">
                            <Heart fill="white" />
                            <span className="text-white font-bold">
                              {item.likes}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle fill="white" />
                            <span className="text-white font-bold">
                              {item.comments}
                            </span>
                          </div>
                        </div>
                        <iframe
                          className="w-77 h-100 object-contain"
                          src={`${import.meta.env.VITE_BASE_URL}${item.video}`}
                        />
                      </div>
                    )}
                  </DialogTrigger>
                  <DialogTitle className="sr-only"></DialogTitle>
                  <DialogContent className="w-250 p-0 rounded-[5px] [&>button]:hidden">
                    {open && selectedPostId && (
                      <PostDetail id={selectedPostId} />
                    )}
                  </DialogContent>
                </Dialog>
              ))}
            </TabsContent>
            <TabsContent value="post-have-user-face">
              <div className="mx-auto w-fit flex flex-col items-center gap-3 mt-15">
                <div className="rounded-full border border-black">
                  <div className="ts-wrapper bg-white rounded-full p-1">
                    <ContactRound
                      className="text-black bg-white rounded-full p-3"
                      size={60}
                    />
                  </div>
                </div>
                <p className="font-extrabold text-[30px]">Chưa có ảnh nào</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default OtherUserInfoPage;
