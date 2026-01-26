import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  AtSign,
  Bookmark,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ContactRound,
  Grid3X3,
  Heart,
  MapPin,
  MessageCircle,
  Plus,
  Settings,
  User,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { NavLink, useNavigate } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Command, CommandInput } from "@/components/ui/command";
import {
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "cmdk";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import type { AppDispatch, RootState } from "@/stores/store";
import { handleLogout } from "@/services/authService";
import { toast } from "sonner";
import { fetchUserInfo } from "@/middlewares/authMiddleware";
import { Spinner } from "@/components/ui/spinner";
import {
  fetchOtherUserInfo,
  fetchUserPosts,
} from "@/middlewares/userInfoMiddleware";
import PostDetail from "@/components/PostDetail";

function UserInfo() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;

    dispatch(fetchUserInfo(accessToken));
  }, [dispatch]);
  const userInfo = useSelector((state: RootState) => {
    // console.log(state.auth);
    return state.auth;
  });

  const handleUploadAvt = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imgUrl = URL.createObjectURL(file);
    // console.log(imgUrl);

    const userRaw = localStorage.getItem("user");
    if (!userRaw) return;
    const user = JSON.parse(userRaw);
    user.profilePicture = imgUrl;

    localStorage.setItem("user", JSON.stringify(user));
  };

  const userId = userInfo?.info?.data?._id;
  const accessToken = localStorage.getItem("access_token");

  useEffect(() => {
    if (!userId || !accessToken) return;

    dispatch(fetchUserPosts({ userId, accessToken }));
    dispatch(fetchOtherUserInfo({ accessToken, userId }));
  }, [dispatch, userId, accessToken]);

  const userPosts = useSelector((state: RootState) => {
    // console.log(state.userInfo);
    return state.userInfo;
  });

  const userInfoHaveFollow = useSelector((state: RootState) => {
    console.log(state.userInfo);
    return state.userInfo.byId[userId];
  });

  if (userInfo.loading)
    return (
      <>
        <Spinner className="scale-200 mt-80" />
      </>
    );

  return (
    <div className="py-10 px-17 absolute left-70 h-screen overflow-y-scroll w-[81%]">
      <div className="flex flex-col gap-10">
        <div className="ml-15 ts-user-info px-17 flex gap-20">
          <div className="ts-user-avt">
            <Dialog>
              <DialogTrigger className="cursor-pointer">
                <Avatar className="w-40 h-40">
                  {userInfo.info?.data?.profilePicture && (
                    <AvatarImage
                      src={`${import.meta.env.VITE_BASE_URL}${userInfo.info.data.profilePicture}`}
                    />
                  )}
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              </DialogTrigger>
              <DialogContent className="[&>button]:hidden rounded-3xl w-150 p-0 -mt-30">
                <DialogDescription className="text-center py-10 border-b active:bg-gray-200 cursor-pointer select-none text-[20px] rounded-t-3xl">
                  Thay đổi ảnh đại diện
                </DialogDescription>
                <DialogHeader className="gap-0">
                  <form className="text-blue-500 font-bold text-center py-3 -mt-4 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-none">
                    <label htmlFor="upload-user-avt" className="cursor-pointer">
                      Tải ảnh lên
                    </label>
                    <input
                      accept="image/*"
                      onChange={handleUploadAvt}
                      type="file"
                      id="upload-user-avt"
                      className="hidden"
                    />
                  </form>
                  <div className="text-red-500 font-bold text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                    Gỡ ảnh hiện tại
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
          {/* End User Avt */}
          <div className="ts-user-info">
            <div className="ts-info-line-1 flex gap-5">
              <div className="ts-user-name">
                <Dialog>
                  <DialogTrigger className="cursor-pointer text-[22px]">
                    {userInfo.info?.data?.username}
                  </DialogTrigger>
                  <DialogContent className="[&>button]:hidden rounded-3xl w-150 p-0">
                    <Tabs defaultValue="user-info" className="">
                      <TabsContent value="user-info">
                        <DialogDescription className="text-center py-2 border-b active:bg-gray-200 cursor-pointer select-none text-[16px] font-medium rounded-t-3xl">
                          Giới thiệu về tải khoản của bạn
                        </DialogDescription>
                        <DialogHeader className="gap-0">
                          <div className="flex flex-col items-center gap-4">
                            <div className="text-blue-500 font-bold text-center pt-3 active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-none">
                              <Avatar className="w-20 h-20">
                                <AvatarImage
                                  src={`${import.meta.env.VITE_BASE_URL}${userInfo?.info?.data?.profilePicture}`}
                                />
                                <AvatarFallback>
                                  <User />
                                </AvatarFallback>
                              </Avatar>
                            </div>
                            <div className="font-bold">
                              {userInfo.info?.data?.username}
                            </div>
                            <div className="text-gray-500 text-center py-3 w-[95%] -mt-4 active:bg-gray-200 cursor-pointer select-none text-[12px] rounded-t-none">
                              Để góp phần xây dựng một cộng đồng chân thực,
                              chúng tôi hiển thị thông tin về các tài khoản trên
                              Instagram. Mọi người có thể xem thông tin này bằng
                              cách nhấn vào biểu tượng ••• trên trang cá nhân
                              của bạn và chọn Giới thiệu về tài khoản này.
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
                                <p className="text-gray-500">
                                  Tháng 8 năm 2020
                                </p>
                              </div>
                            </div>
                            <TabsList>
                              <TabsTrigger
                                className="flex gap-3 justify-between w-full cursor-pointer items-center hover:bg-white p-0 mb-2"
                                value="show-country"
                              >
                                <div className="flex gap-3 items-center jus">
                                  <MapPin size={30} />
                                  <div className="flex flex-col items-start">
                                    <p>Vị trí của tài khoản</p>
                                    <p className="text-gray-500">Việt Nam</p>
                                  </div>
                                </div>
                                <ChevronRight />
                              </TabsTrigger>
                            </TabsList>
                          </div>
                        </DialogHeader>
                        <div className="flex justify-center w-full cursor-pointer">
                          <DialogClose asChild>
                            <Button className="cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white w-full rounded-b-3xl rounded-t-none h-11">
                              Đóng
                            </Button>
                          </DialogClose>
                        </div>
                      </TabsContent>
                      <TabsContent value="show-country">
                        <TabsList className="border-b shadow-none rounded-none">
                          <TabsTrigger
                            value="user-info"
                            className="hover:bg-white"
                          >
                            <ChevronLeft />
                            <p className="font-medium ml-25">
                              Quốc gia/khu vực chính
                            </p>
                          </TabsTrigger>
                        </TabsList>
                        <div className="p-3 border-b">
                          <div className="flex justify-between w-full items-center">
                            <div>
                              <p>Hiển thị quốc gia/khu vực</p>
                              <p className="text-gray-500 mb-2">Việt Nam</p>
                            </div>
                            <Switch className="cursor-pointer" />
                          </div>
                          <div className="text-gray-500 text-[12px]">
                            Đây là quốc gia/khu vực mà tài khoản của bạn hoạt
                            động. Nếu bạn tắt đi, mọi người sẽ không nhìn thấy
                            vị trí nhưng biết là bạn chọn không hiển thị.
                          </div>
                        </div>
                        <div className="flex justify-center w-full cursor-pointer">
                          <DialogClose asChild>
                            <Button className="cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white w-full rounded-b-3xl rounded-t-none h-11">
                              Đóng
                            </Button>
                          </DialogClose>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </div>
              {/* End Username */}
              <div className="flex gap-2">
                <div className="ts-user-info-edit">
                  <NavLink to={"/account-edit"}>
                    <Button className="bg-gray-200 text-black hover:bg-gray-300 cursor-pointer">
                      Chỉnh sửa trang cá nhân
                    </Button>
                  </NavLink>
                </div>
                {/* End User Info Edit */}
                <div className="ts-user-store">
                  <NavLink to={"/user-store"}>
                    <Button className="bg-gray-200 text-black hover:bg-gray-300 cursor-pointer">
                      Xem kho lữu trữ
                    </Button>
                  </NavLink>
                </div>
                {/* End User Store */}
                <Dialog>
                  <DialogTrigger>
                    <Settings className="cursor-pointer hover:scale-110" />
                  </DialogTrigger>
                  <DialogContent className="[&>button]:hidden rounded-3xl w-140 p-0">
                    <DialogHeader className="gap-0">
                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-3xl">
                        Ứng dụng và trang web
                      </div>
                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                        Mã QR
                      </div>
                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                        Thông báo
                      </div>

                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                        Cài đặt và quyền riêng tư
                      </div>
                      <div className="text-center py-3 border-b active:bg-gray-200 select-none text-[14px] cursor-pointer">
                        Meta đã xác minh
                      </div>
                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                        Giám sát
                      </div>
                      <div className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]">
                        Hoạt động đăng nhập
                      </div>
                      <NavLink
                        to={"/change-password"}
                        className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]"
                      >
                        Đổi mật khẩu
                      </NavLink>
                      <div
                        onClick={async () => {
                          const accessToken =
                            localStorage.getItem("access_token");
                          const refreshToken =
                            localStorage.getItem("refresh_token");
                          if (!accessToken || !refreshToken) return;
                          const res = await handleLogout(
                            accessToken,
                            refreshToken,
                          );
                          if (res) {
                            toast.success(res.message);
                            setTimeout(() => {
                              localStorage.clear();
                              navigate("/login");
                            }, 2000);
                          }
                        }}
                        className="text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]"
                      >
                        Đăng xuất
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
                  <span className="font-bold">
                    {userInfoHaveFollow?.followersCount}
                  </span>{" "}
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
                        <CommandItem>Calendar</CommandItem>
                        <CommandItem>Search Emoji</CommandItem>
                        <CommandItem>Calculator</CommandItem>
                      </CommandGroup>
                      <CommandSeparator />
                    </CommandList>
                  </Command>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger className="cursor-pointer">
                  Đang theo dõi{" "}
                  <span className="font-bold">
                    {" "}
                    {userInfoHaveFollow?.followingCount}
                  </span>{" "}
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
                        <CommandItem>Calendar</CommandItem>
                        <CommandItem>Search Emoji</CommandItem>
                        <CommandItem>Calculator</CommandItem>
                      </CommandGroup>
                      <CommandSeparator />
                    </CommandList>
                  </Command>
                </DialogContent>
              </Dialog>
            </div>
            {/* End Info Line 2 */}
            <div className="ts-info-line-3 flex flex-col gap-1">
              <p className="font-medium">{userInfo.info?.data?.fullName}</p>
              <Button className="w-fit bg-gray-200 hover:bg-gray-300 text-black rounded-full cursor-pointer h-6">
                <AtSign size={15} />
                <span className="text-[12px]">
                  {userInfo.info?.data?.username}
                </span>
              </Button>
            </div>
            {/* End Info Line 3 */}
          </div>
          {/* End Info Line */}
        </div>
        <div className="ts-add-new ml-15">
          <Dialog>
            <DialogTrigger>
              <div className="cursor-pointer rounded-full border-4 border-gray-200 ml-15">
                <div className="ts-wrapper bg-white rounded-full p-1">
                  <Plus
                    className="text-gray-300 bg-gray-100 rounded-full p-3"
                    size={70}
                  />
                </div>
              </div>
              <p className="text-[12px] font-medium mt-2">Mới</p>
            </DialogTrigger>
            <DialogContent className="rounded-3xl w-150 p-0 -mt-30">
              <DialogDescription className="text-center py-5 border-b active:bg-gray-200 cursor-pointer select-none text-[16px] font-medium rounded-t-3xl">
                Tin nổi bật mới
              </DialogDescription>
              <DialogHeader className="gap-0">
                <div className="text-center py-6 -mt-4 border-b cursor-pointer select-none text-[14px] rounded-t-none">
                  <input
                    type="text"
                    id="upload-post-name"
                    className="w-[95%] px-2 h-10 rounded-[7px] bg-gray-100"
                    placeholder="Tên tin nổi bật"
                  />
                </div>
              </DialogHeader>
              <div className="flex justify-center w-full cursor-pointer">
                <Button className="cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white font-medium w-full rounded-b-3xl rounded-t-none -mt-4 h-11">
                  Tiếp
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {/* End Add New */}
      </div>
      {/* End User Info */}
      <div className="ts-user-posts ml-22 w-[85%] mt-15">
        <Tabs defaultValue="posts-list" className="w-full">
          <TabsList className="border-b rounded-none">
            <TabsTrigger
              className="flex justify-center items-center hover:bg-white text-gray-500 data-[state=active]:text-black"
              value="posts-list"
            >
              <Grid3X3 />
            </TabsTrigger>
            <TabsTrigger
              className="flex justify-center items-center hover:bg-white text-gray-500 data-[state=active]:text-black"
              value="post-liked"
            >
              <Bookmark />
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
            className="flex flex-wrap w-[101%] items-start gap-1"
          >
            {userPosts?.posts?.data?.posts.map((item: any) => (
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
                  {open && selectedPostId && <PostDetail id={selectedPostId} />}
                </DialogContent>
              </Dialog>
            ))}
          </TabsContent>
          <TabsContent value="post-liked" className="">
            <div className="flex justify-between items-center mt-5">
              <p className="text-[12px] text-gray-500">
                Chỉ mình bạn có thể xem mục mình đã lưu
              </p>
              <Dialog>
                <DialogTrigger>
                  <p className="text-blue-500 font-medium">+ Bộ sưu tập mới</p>
                </DialogTrigger>
                <DialogContent className="rounded-3xl w-150 p-0 -mt-30">
                  <DialogDescription className="text-center py-5 border-b active:bg-gray-200 cursor-pointer select-none text-[16px] font-medium rounded-t-3xl">
                    Tin bộ sưu tập
                  </DialogDescription>
                  <DialogHeader className="gap-0">
                    <div className="text-center py-6 -mt-4 border-b cursor-pointer select-none text-[14px] rounded-t-none">
                      <input
                        type="text"
                        id="upload-post-name"
                        className="w-[95%] px-2 h-10 rounded-[7px] bg-gray-100"
                        placeholder="Tên tin nổi bật"
                      />
                    </div>
                  </DialogHeader>
                  <div className="flex justify-center w-full cursor-pointer">
                    <Button className="cursor-pointer bg-white text-black active:bg-gray-200 hover:bg-white font-medium w-full rounded-b-3xl rounded-t-none -mt-4 h-11">
                      Tiếp
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="mx-auto w-fit flex flex-col items-center gap-3 mt-15">
              <div className="rounded-full border border-black">
                <div className="ts-wrapper bg-white rounded-full p-1">
                  <Bookmark
                    className="text-black bg-white rounded-full p-3"
                    size={60}
                  />
                </div>
              </div>
              <p className="font-extrabold text-[30px]">Lưu</p>
              <p className="font-normal text-[14px] w-90 text-center">
                Lưu ảnh và video mà bạn muốn xem lại. Sẽ không có ai được thông
                báo và chỉ mình bạn có thể xem những gì mình đã lưu.
              </p>
            </div>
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
              <p className="font-extrabold text-[30px]">Ảnh có mặt bạn</p>
              <p className="font-normal text-[14px] w-90 text-center">
                Khi mọi người gắn thẻ bạn trong ảnh, ảnh sẽ xuất hiện tại đây.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
}

export default UserInfo;
