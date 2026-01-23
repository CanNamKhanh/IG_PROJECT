import Footer from "@/components/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { RootState } from "@/stores/store";
import {
  ALargeSmall,
  ArrowDownToLineIcon,
  AtSign,
  BadgeCheck,
  Ban,
  Bell,
  BellOff,
  ChevronRight,
  CircleOff,
  CircleStarIcon,
  Computer,
  Crown,
  EyeOff,
  HeartOff,
  Home,
  ImagePlay,
  Languages,
  LifeBuoy,
  Lock,
  MessageCircle,
  MessageSquare,
  MonitorSmartphone,
  PersonStanding,
  Repeat,
  Search,
  Send,
  ShieldCheck,
  SquareKanban,
  User,
  UserCircle2,
  UserCog,
  UserRoundX,
  Users,
  UserX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  handleDeleteProfilePicture,
  handleUpdateUserInfo,
} from "@/services/userInfoService";
import { saveUserInfo } from "@/reducers/authSlice";
import { toast } from "sonner";

const languages = [
  { id: "vi", name: "Tiếng Việt", selected: true },
  { id: "af", name: "Afrikaans", selected: false },
  { id: "ar", name: "العربية", selected: false },
  { id: "cs", name: "Čeština", selected: false },
  { id: "da", name: "Dansk", selected: false },
  { id: "de", name: "Deutsch", selected: false },
  { id: "el", name: "Ελληνικά", selected: false },
  { id: "en", name: "English", selected: false },
  { id: "en-gb", name: "English (UK)", selected: false },
  { id: "es", name: "Español (España)", selected: false },
  { id: "fi", name: "Suomi", selected: false },
  { id: "fr", name: "Français", selected: false },
  { id: "hu", name: "Magyar", selected: false },
  { id: "it", name: "Italiano", selected: false },
  { id: "ja", name: "日本語", selected: false },
];

const schema = z.object({
  bio: z
    .string()
    .min(8, { message: "Mật khẩu phải chứa tối thiểu 8 ký tự" })
    .or(z.literal("")),
  websize: z
    .string()
    .min(8, { message: "Mật khẩu nhập lại phải chứa tối thiếu 8 ký tự" })
    .or(z.literal("")),
  gender: z
    .string()
    .min(1, { message: "Vui lòng chọn giới tính" })
    .or(z.literal("")),
  fullName: z
    .string()
    .min(5, { message: "Tên người dùng phải chứa tối thiểu 5 ký tự" })
    .or(z.literal("")),
  profilePicture: z.instanceof(File).optional(),
});
type FormData = z.infer<typeof schema>;

function AccountEditPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tagPermission, setTagPermission] = useState("everyone");
  const [mentionPermission, setMentionPermission] = useState("everyone");
  const [commentPermission, setCommentPermission] = useState("everyone");
  const [gifCommentEnabled, setGifCommentEnabled] = useState(true);
  const [expandedTag, setExpandedTag] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("vi");
  const userInfo = useSelector((state: RootState) => {
    console.log(state.auth);
    return state.auth;
  });

  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) return;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    if (userInfo?.info?.data) {
      reset({
        fullName: userInfo.info.data.fullName ?? "",
        bio: userInfo.info.data.bio ?? "",
        gender: userInfo.info.data.gender ?? "",
        websize: userInfo.info.data.websize ?? "",
      });
    }
  }, [userInfo, reset]);

  const onSubmit = async (data: FormData) => {
    const res = await handleUpdateUserInfo(
      accessToken!,
      data.fullName,
      data.bio,
      data.websize,
      data.gender,
      data.profilePicture,
    );
    console.log(res);
    dispatch(saveUserInfo(res));
    if (res) {
      toast.success(res.message);
      setTimeout(() => {
        navigate(0);
      }, 2000);
    }
  };

  const deleteProfilePicture = async () => {
    const res = await handleDeleteProfilePicture(accessToken);
    console.log(res);
    if (res) {
      toast.success(res.message);
      setTimeout(() => {
        navigate(0);
      }, 2000);
    }
  };

  const bioValue = watch("bio") || "";

  return (
    <div className="bg-white overflow-hidden absolute top-0 left-60">
      <Tabs
        defaultValue="account-edit"
        className="flex flex-row overflow-hidden h-full"
      >
        <div className="ts-left-column h-screen w-87 border py-10 px-5 overflow-y-auto overflow-x-hidden">
          <h1 className="font-bold text-[20px] ml-5">Cài đặt</h1>
          <div className="ts-meta-box rounded-2xl shadow-2xl p-5 mt-5 hover:bg-gray-100">
            <NavLink to={"/"}>
              <div className="flex gap-1 mb-2">
                <img src="/meta.svg" alt="" className="w-5" />
                <p className="font-medium">Meta</p>
              </div>
              <p className="font-bold mb-1">Trung tâm tài khoản</p>
              <p className="text-[12px] text-gray-500 mb-3">
                Quản lý phần cài đặt tài khoản vài trải nghiệm kết nối trên các
                công nghệ của Meta.
              </p>
              <div className="text-[12px] text-gray-500 flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <User size={20} />
                  <p>Thông tin cá nhân</p>
                </div>
                <div className="flex gap-2 items-center">
                  <ShieldCheck size={20} />
                  <p>Mật khẩu và bảo mật</p>
                </div>
                <div className="flex gap-2 items-center">
                  <Computer size={20} />
                  <p>Tùy chọn quảng cáo</p>
                </div>
              </div>
              <p className="text-blue-700 text-[12px] font-medium mt-3">
                Xem thêm trong Trung tâm tài khoản
              </p>
            </NavLink>
          </div>
          <TabsList defaultValue="account-edit" className="flex flex-col mt-5">
            <section className="text-[12px] font-medium text-gray-500 p-3">
              Cách bạn dùng Instagram
            </section>

            <TabsTrigger
              value="account-edit"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <UserCircle2 />
              <span className="text-start whitespace-normal text-[14px]">
                Chỉnh sửa hồ sơ trang cá nhân
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="notification"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Bell />
              <span className="text-start whitespace-normal text-[14px]">
                Thông báo
              </span>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Ai có thể xem nội dung của bạn
            </section>

            <TabsTrigger
              value="privacy"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Lock />
              <span className="text-start whitespace-normal text-[14px]">
                Quyền riêng tư của tài khoản
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="best-friend"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <CircleStarIcon />
              <span className="text-start whitespace-normal text-[14px]">
                Bạn thân
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="locked-user"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Ban />
              <span className="text-start whitespace-normal text-[14px]">
                Đã chặn
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="story"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <CircleOff />
              <span className="text-start whitespace-normal text-[14px]">
                Tin và vị trí
              </span>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Cách người khác có thể tương tác với bạn
            </section>

            <TabsTrigger
              value="story-message-response"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Send />
              <span className="text-start whitespace-normal text-[14px]">
                Tin nhắn và lượt phản hồi tin
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="tags"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <AtSign />
              <span className="text-start whitespace-normal text-[14px]">
                Thẻ và lượt nhắc
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="comments"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <MessageCircle />
              <span className="text-start whitespace-normal text-[14px]">
                Bình luận
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="share-and-recycle"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Repeat />
              <span className="text-start whitespace-normal text-[14px]">
                Chia sẻ và tái sử dụng
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="limit"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <UserX />
              <span className="text-start whitespace-normal text-[14px]">
                Tài khoản bị hạn chế
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="hide-word"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <ALargeSmall />
              <span className="text-start whitespace-normal text-[14px]">
                Từ bị ẩn
              </span>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Nội dung bạn nhìn thấy
            </section>

            <TabsTrigger
              value="off-account"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <BellOff />
              <span className="text-start whitespace-normal text-[14px]">
                Tài khoản bạn tắt
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="choose-content"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <ImagePlay />
              <span className="text-start whitespace-normal text-[14px]">
                Tùy chọn nội dung
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="likes-and-shares"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <HeartOff />
              <span className="text-start whitespace-normal text-[14px]">
                Số lượt thích và lượt chia sẻ
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="subscription-package"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Crown />
              <span className="text-start whitespace-normal text-[14px]">
                Gói đăng ký
              </span>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Ứng dụng và file phương tiện của bạn
            </section>

            <TabsTrigger
              value="stored-and-download"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <ArrowDownToLineIcon />
              <span className="text-start whitespace-normal text-[14px]">
                Lưu trữ và tải xuống
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="accessibility"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <PersonStanding />
              <span className="text-start whitespace-normal text-[14px]">
                Trợ năng
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="languages"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <Languages />
              <span className="text-start whitespace-normal text-[14px]">
                Ngôn ngữ
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="website-permissions"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <MonitorSmartphone />
              <span className="text-start whitespace-normal text-[14px]">
                Quyền trên trang web
              </span>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Trung tâm gia đình
            </section>

            <TabsTrigger
              value="supervisory-rights"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <a
                className="flex items-center gap-3"
                href="https://familycenter.instagram.com/accounts/17841440497090167/?entrypoint=supervision_web&fc_session_id=9f6b135a-4b94-409b-8566-c98fc4311132&account_type=INSTAGRAM&is_home_entry=1"
              >
                <Home />
                <span className="text-start whitespace-normal text-[14px]">
                  Quyền giám sát đối với Tài khoản teen
                </span>
              </a>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Dành cho chuyên gia
            </section>

            <TabsTrigger
              value="tools-and-account-types"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <SquareKanban className="rotate-180" />
              <span className="text-start whitespace-normal text-[14px]">
                Công cụ và loại tài khoản
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="show-off-account"
              className="w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <a
                className="flex items-center gap-3"
                href="https://accountscenter.instagram.com/meta_verified/?entrypoint=nme_ig_standard_settings_entrypoint_web"
              >
                <BadgeCheck />
                <span className="text-start whitespace-normal text-[14px]">
                  "Khoe" trang cá nhân đã xác minh
                </span>
              </a>
            </TabsTrigger>

            <section className="text-[12px] font-medium text-gray-500 p-3">
              Thông tin khác và hỗ trợ
            </section>

            <TabsTrigger
              value="helps"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <LifeBuoy />
              <span className="text-start whitespace-normal text-[14px]">
                Trợ giúp
              </span>
            </TabsTrigger>

            <TabsTrigger
              value="privacy-center"
              className="w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <a
                className="flex items-center gap-3"
                href="https://privacycenter.instagram.com/?entry_point=instagram_settings_page"
              >
                <ShieldCheck />
                <span className="text-start whitespace-normal text-[14px]">
                  Trung tâm quyền riêng tư
                </span>
              </a>
            </TabsTrigger>

            <TabsTrigger
              value="account-state"
              className="flex items-center gap-3 w-full hover:bg-gray-100 data-[state=active]:bg-gray-100 rounded-[7px] py-3 px-2 cursor-pointer"
            >
              <User />
              <span className="text-start whitespace-normal text-[14px]">
                Trạng thái tài khoản
              </span>
            </TabsTrigger>
          </TabsList>
        </div>
        {/* End Ts Left Col */}
        <div className="ts-right-col overflow-y-auto">
          <TabsContent
            value="account-edit"
            className="h-screen overflow-y-scroll py-10 flex-1 px-20"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-10 max-w-3xl mx-auto"
            >
              <h2 className="font-bold text-[20px]">Chỉnh sửa trang cá nhân</h2>
              <div className="ts-change-avt rounded-2xl w-full bg-[#F3F5F7] p-3 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <div className="ts-user-avt">
                    <Dialog>
                      <DialogTrigger className="cursor-pointer">
                        <Avatar className="w-15 h-15">
                          {userInfo.info?.data?.profilePicture && (
                            <AvatarImage
                              src={`${import.meta.env.VITE_BASE_URL}${userInfo.info.data.profilePicture}`}
                            />
                          )}
                          <AvatarFallback className="bg-gray-200">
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
                            <label
                              htmlFor="upload-user-avt"
                              className="cursor-pointer"
                            >
                              Tải ảnh lên
                            </label>
                            <input
                              onChange={(e) => {
                                setValue(
                                  "profilePicture",
                                  e.target.files?.[0],
                                  {
                                    shouldValidate: true,
                                  },
                                );
                              }}
                              accept="image/*"
                              type="file"
                              id="upload-user-avt"
                              className="hidden"
                            />
                          </form>
                          <div
                            onClick={deleteProfilePicture}
                            className="text-red-500 font-bold text-center py-3 border-b active:bg-gray-200 cursor-pointer select-none text-[14px]"
                          >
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
                  <div className="flex flex-col">
                    <span className="font-bold">
                      {userInfo?.info?.data?.username}
                    </span>
                    <span className="text-gray-500">
                      {userInfo?.info?.data?.fullName}
                    </span>
                  </div>
                </div>
                <div className="ts-change-avt-btn">
                  <Dialog>
                    <DialogTrigger asChild className="cursor-pointer">
                      <Button className="text-white font-bold bg-blue-700 hover:bg-blue-900 cursor-pointer">
                        Đổi ảnh
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="[&>button]:hidden rounded-3xl w-150 p-0 -mt-30">
                      <DialogDescription className="text-center py-10 border-b active:bg-gray-200 cursor-pointer select-none text-[20px] rounded-t-3xl">
                        Thay đổi ảnh đại diện
                      </DialogDescription>
                      <DialogHeader className="gap-0">
                        <form className="text-blue-500 font-bold text-center py-3 -mt-4 border-b active:bg-gray-200 cursor-pointer select-none text-[14px] rounded-t-none">
                          <label
                            htmlFor="upload-user-avt"
                            className="cursor-pointer"
                          >
                            Tải ảnh lên
                          </label>
                          <input
                            accept="image/*"
                            onChange={(e) => {
                              setValue("profilePicture", e.target.files?.[0], {
                                shouldValidate: true,
                              });
                            }}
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
                {/* End Change AVT Btn */}
              </div>
              {/* End Change AVT Section */}

              <div className="ts-full-name flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">Tên đầy đủ</h3>
                <Input
                  {...register("fullName")}
                  placeholder="Tên đầy đủ"
                  className="w-full text-gray-600 p-5"
                />
                {errors?.fullName?.message && (
                  <span className="text-red-500 text-[12px]">
                    {errors.fullName.message}
                  </span>
                )}
              </div>
              {/* End Full Name */}

              <div className="ts-web-page flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">Trang web</h3>
                <div className="cursor-not-allowed">
                  <Input
                    {...register("websize")}
                    placeholder="Trang web"
                    disabled={true}
                    className="bg-[#F3F5F7] w-full text-gray-600 p-5"
                  />
                </div>
                <p className="text-[12px] text-gray-500">
                  Bạn chỉ có thể chỉnh sửa liên kết trên di động. Hãy mở ứng
                  dụng Instagram và chỉnh sửa trang cá nhân của bạn để thay đổi
                  trang web trong phần tiểu sử.
                </p>
              </div>
              {/* End Web Page Section */}

              <div className="ts-biography flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">Tiểu sử</h3>
                <div className="relative">
                  <textarea
                    {...register("bio")}
                    placeholder="Tiểu sử"
                    maxLength={150}
                    className="resize-none max-h-30 pr-16 w-full border rounded-2xl px-5 py-2 focus:border-black"
                  />

                  <span className="absolute bottom-4 right-3 text-xs text-gray-500">
                    {bioValue.length} / 150
                  </span>
                </div>
              </div>
              {/* End Biography Section */}

              <div className="ts-show-thread flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">
                  Hiển thị huy hiệu Threads
                </h3>
                <div className="w-full border rounded-2xl px-5 py-4 flex justify-between items-center">
                  <span>Hiển thị huy hiệu Threads</span>
                  <Switch className="cursor-pointer scale-125" />
                </div>
              </div>
              {/* End Show Thread Section */}

              <div className="ts-gender flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">Giới tính</h3>
                <div className="w-full border rounded-2xl px-5 py-4 cursor-pointer">
                  <select
                    {...register("gender")}
                    className="w-full flex justify-between items-center cursor-pointer select-none"
                  >
                    <option value="male" className="cursor-pointer">
                      Nam
                    </option>
                    <option value="female" className="cursor-pointer">
                      Nữ
                    </option>
                    <option value="other" className="cursor-pointer">
                      Khác
                    </option>
                  </select>
                </div>
                <p className="text-[12px] text-gray-500">
                  Thông tin này sẽ không xuất hiện trên trang cá nhân công khai
                  của bạn.
                </p>
              </div>
              {/* End Gender Section */}

              <div className="ts-show-account-in-user-page flex flex-col gap-3">
                <h3 className="text-[16px] font-bold">
                  Hiển thị gợi ý tài khoản trên trang cá nhân
                </h3>
                <div className="w-full border rounded-2xl px-5 py-4 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span>Hiển thị gợi ý tài khoản trên trang cá nhân</span>
                    <p className="text-[12px] text-gray-500">
                      Chọn có cho mọi người thấy các gợi ý tài khoản tương tự
                      trên trang cá nhân của bạn và có cho hệ thống gợi ý tài
                      khoản của bạn trên các trang cá nhân khác hay không.
                    </p>
                  </div>
                  <Switch className="cursor-pointer scale-125" />
                </div>
              </div>
              {/* End Show Account In User Page Section */}

              <p className="text-[12px] text-gray-500">
                Một số thông tin trên trang cá nhân (chẳng hạn như tên, tiểu sử
                và liên kết của bạn) sẽ hiển thị với mọi người.
                <a
                  href="https://help.instagram.com/347751748650214?ref=igweb"
                  className="text-blue-700"
                >
                  {" "}
                  Xem thông tin nào sẽ hiển thị trên trang cá nhân
                </a>
              </p>

              <Button
                disabled={!isValid}
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 rounded-xl ml-auto cursor-pointer text-white w-70 py-6"
              >
                Gửi
              </Button>
              <Footer />
            </form>
          </TabsContent>
          <TabsContent
            value="notification"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Thông báo</h2>
              <div className="w-full border rounded-3xl p-5 flex flex-col gap-5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Thông báo đẩy</span>
                  <ChevronRight />
                </div>
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Thông báo qua email</span>
                  <ChevronRight />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="privacy"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10 min-w-0 w-full">
              <h2 className="font-bold text-[20px]">
                Quyền riêng tư của tài khoản
              </h2>
              <div className="w-full border rounded-3xl px-5 py-7 flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <span>Tài khoản riêng tư</span>
                  <Switch className="scale-125 cursor-pointer" />
                </div>
              </div>
              <p className="text-[12px] text-gray-500 max-w-3xl">
                Khi bạn đặt tài khoản ở chế độ công khai, bất cứ ai trên hoặc
                ngoài Instagram cũng có thể xem trang cá nhân và bài viết của
                bạn, ngay cả khi họ không có tài khoản Instagram.
              </p>
              <p className="text-[12px] text-gray-500 max-w-3xl -mt-5">
                Khi bạn đặt tài khoản ở chế độ riêng tư, chỉ những người theo
                dõi mà bạn phê duyệt mới có thể xem những gì bạn chia sẻ (bao
                gồm cả ảnh/video trên trang vị trí và hashtag) cũng như danh
                sách người theo dõi và đang theo dõi. Một số thông tin trên
                trang cá nhân của bạn (chẳng hạn như ảnh đại diện và tên người
                dùng) sẽ hiển thị với bất kỳ ai trên và ngoài Instagram.{" "}
                <a
                  href="https://help.instagram.com/116024195217477"
                  className="text-[12px] text-blue-800 "
                >
                  Tìm hiểu thêm
                </a>
              </p>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="best-friend"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-5">
              <h2 className="font-bold text-[20px]">Bạn thân</h2>
              <Dialog>
                <p className="text-gray-500 text-[14px]">
                  Chúng tôi sẽ không gửi thông báo khi bạn chỉnh sửa danh sách
                  bạn thân của mình.{" "}
                  <DialogTrigger className="text-blue-800 cursor-pointer">
                    Cách hoạt động
                  </DialogTrigger>
                  <DialogContent className="w-150 -mt-15 rounded-4xl p-0">
                    <DialogDescription className="text-black text-[16px] text-center pt-5 font-medium">
                      Cách hoạt động của tính năng Bạn thân
                    </DialogDescription>
                    <Separator />
                    <div className="px-7 py-3 flex flex-col gap-5 pb-10">
                      <div className="flex gap-5">
                        <Users />
                        <div className="flex flex-col">
                          <span className="text-[14px]">
                            Chọn ai vào danh sách của bạn
                          </span>
                          <span className="text-gray-500 text-[14px] w-120">
                            Khi bạn thêm người, họ có thể xem tin bạn chia sẻ
                            với danh sách.
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-5">
                        <CircleStarIcon />
                        <div className="flex flex-col text-[14px]">
                          <span className="text-[14px]">
                            Chỉ chia sẻ với họ
                          </span>
                          <span className="text-gray-500 w-120">
                            Một số tin không phải dành cho mọi người. Ảnh và
                            video được chia sẻ với danh sách của bạn sẽ có nhãn
                            đặc biệt.
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-5">
                        <EyeOff />
                        <div className="flex flex-col">
                          <span className="text-[14px]">
                            Chỉ bạn mới biết có ai trong danh sách của mình
                          </span>
                          <span className="text-gray-500 text-[14px] w-120">
                            Những người trên danh sách bạn thân sẽ biết là họ có
                            trong danh sách nhưng không xem được danh sách đó.
                          </span>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </p>
              </Dialog>
              <Command>
                <CommandInput placeholder="Tìm kiếm" />
                <CommandList className="mt-3">
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandItem className="cursor-pointer">User 1</CommandItem>
                  <CommandItem className="cursor-pointer">User 2</CommandItem>
                  <CommandItem className="cursor-pointer">User 3</CommandItem>
                </CommandList>
              </Command>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="locked-user"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-5">
              <h2 className="font-bold text-[20px]">Tài khoản đã chặn</h2>
              <p className="text-gray-500">
                Bạn có thể chặn mọi người bất cứ lúc nào từ trang cá nhân của
                họ.
              </p>
            </div>
            <p className="text-center text-gray-500 text-[14px]">
              Bạn chưa chặn ai.
            </p>
            <Footer />
          </TabsContent>
          <TabsContent
            value="story"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">
                Ẩn tin và video trực tiếp
              </h2>
              <div className="w-full border rounded-3xl px-5 py-6 flex flex-col gap-5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span> Ẩn tin và video trực tiếp khỏi</span>
                  <ChevronRight />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="story-message-response"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">
                Tin nhắn và lượt phản hồi tin
              </h2>
              <div>
                <h3 className="font-bold mb-5">
                  Cách mọi người có thể liên hệ với bạn
                </h3>
                <div className="w-full border rounded-3xl p-5 flex flex-col gap-5">
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Kiểm soát tin nhắn</span>
                    <ChevronRight />
                  </div>
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Lượt phản hồi tin</span>
                    <ChevronRight />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-5">
                Ai có thể nhìn thấy khi bạn online
              </h3>
              <div className="w-full border rounded-3xl p-5 flex flex-col gap-5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Hiện thị trạng thái hoạt động</span>
                  <ChevronRight />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="tags"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Thẻ và lượt nhắc</h2>
              <div className="w-full max-w-2xl space-y-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold text-foreground">
                      Ai có thể gặn thể bạn
                    </h2>
                    <p className="text-[12px] text-muted-foreground">
                      Chọn ai có thể gặn thể bạn trong ảnh và video của họ. Khi
                      có gặn thể bạn, mọi người sẽ biết liều bạn có cho phép họ
                      gặn thể bạn hay không.
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      Bạn hiện đã bật tính năng Giới hạn tương tác, do đó một số
                      người không thể gặn thể hay nhắc đến bạn.
                    </p>
                  </div>

                  <div className="space-y-3 border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <RadioGroup
                        value={tagPermission}
                        onValueChange={setTagPermission}
                      >
                        <div className="flex items-center space-x-3 py-2">
                          <RadioGroupItem value="everyone" id="tag-everyone" />
                          <Label
                            htmlFor="tag-everyone"
                            className="text-[16px] font-medium text-foreground cursor-pointer"
                          >
                            Cho phép mọi người gặn thể bạn
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 py-2">
                          <RadioGroupItem
                            value="followers"
                            id="tag-followers"
                          />
                          <Label
                            htmlFor="tag-followers"
                            className="text-[16px] font-medium text-foreground cursor-pointer"
                          >
                            Cho phép những người bạn theo dõi gặn thể bạn
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 py-2">
                          <RadioGroupItem value="nobody" id="tag-nobody" />
                          <Label
                            htmlFor="tag-nobody"
                            className="text-[16px] font-medium text-foreground cursor-pointer"
                          >
                            Không cho phép gặn thể
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <Collapsible
                      open={expandedTag}
                      onOpenChange={setExpandedTag}
                    >
                      <CollapsibleTrigger className="flex items-center justify-between w-full text-[12px] font-medium text-foreground hover:text-muted-foreground transition-colors py-2 mt-2 border-t border-border pt-3">
                        <span className="cursor-pointer text-[16px]">
                          Phê duyệt thể theo cách thủ công
                        </span>
                        <ChevronRight
                          className={`w-5 h-5 transition-transform ${
                            expandedTag ? "rotate-90" : ""
                          }`}
                        />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="text-[12px] text-muted-foreground pt-3">
                        <p>
                          Những mục gặn thể của bạn sẽ không xuất hiện công khai
                          cho đến khi bạn phê duyệt chúng. Các mục đó có thể
                          được xem bởi những người được gắn thẻ và mạng lưới của
                          họ.
                        </p>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </div>

                {/* Mention Permission Section */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold text-foreground">
                      Ai có thể @nhắc đến bạn
                    </h2>
                    <p className="text-[12px] text-muted-foreground">
                      Chọn ai có thể @nhắc đến bạn để đề liên kết với tài khoản
                      của bạn trong tin, ghi chú, bình luận, video trực tiếp,
                      tiêu sử và chủ thích của họ. Khi @nhắc đến bạn, mọi người
                      sẽ biết liều bạn có cho phép họ @nhắc đến bạn hay không.
                    </p>
                  </div>

                  <div className="space-y-3 border border-border rounded-lg p-4">
                    <RadioGroup
                      value={mentionPermission}
                      onValueChange={setMentionPermission}
                    >
                      <div className="flex items-center space-x-3 py-2">
                        <RadioGroupItem
                          value="everyone"
                          id="mention-everyone"
                        />
                        <Label
                          htmlFor="mention-everyone"
                          className="text-[16px] font-medium text-foreground cursor-pointer"
                        >
                          Mọi người đều có thể nhắc đến bạn
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 py-2">
                        <RadioGroupItem
                          value="followers"
                          id="mention-followers"
                        />
                        <Label
                          htmlFor="mention-followers"
                          className="text-[16px] font-medium text-foreground cursor-pointer"
                        >
                          Cho phép những người bạn theo dõi nhắc đến bạn
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 py-2">
                        <RadioGroupItem value="nobody" id="mention-nobody" />
                        <Label
                          htmlFor="mention-nobody"
                          className="text-[16px] font-medium text-foreground cursor-pointer"
                        >
                          Không cho phép nhắc đến
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="comments"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Bình luận</h2>
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">
                  Cho phép bình luận của
                </h2>

                <div className="space-y-3">
                  <RadioGroup
                    value={commentPermission}
                    onValueChange={setCommentPermission}
                  >
                    <div className="flex items-center space-x-4 py-2">
                      <RadioGroupItem
                        value="everyone"
                        id="comment-everyone"
                        className="scale-150"
                      />
                      <Label
                        htmlFor="comment-everyone"
                        className="text-[16px] font-medium text-foreground cursor-pointer"
                      >
                        Mọi người
                      </Label>
                    </div>
                    <div className="flex items-center space-x-4 py-2">
                      <RadioGroupItem
                        value="following"
                        className="scale-150"
                        id="comment-following"
                      />
                      <Label
                        htmlFor="comment-following"
                        className="text-[16px] font-medium text-foreground cursor-pointer flex flex-col items-start"
                      >
                        <span>Người mà bạn theo dõi</span>
                        <span className="text-xs font-normal text-glue-500">
                          50 người
                        </span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-4 py-2">
                      <RadioGroupItem
                        value="followers"
                        id="comment-followers"
                        className="scale-150"
                      />
                      <Label
                        htmlFor="comment-followers"
                        className="text-[16px] font-medium text-foreground cursor-pointer flex flex-col items-start"
                      >
                        <span>Người theo dõi bạn</span>
                        <span className="text-xs font-normal text-gray-500">
                          49 người
                        </span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-4 py-2">
                      <RadioGroupItem
                        value="mutual"
                        id="comment-mutual"
                        className="scale-150"
                      />
                      <Label
                        htmlFor="comment-mutual"
                        className="text-[16px] font-medium text-foreground cursor-pointer flex flex-col items-start"
                      >
                        <span>
                          Những người bạn theo dõi và những người theo dõi bạn
                        </span>
                        <span className="text-xs font-normal text-gray-500">
                          64 người
                        </span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-4 py-2">
                      <RadioGroupItem
                        value="all"
                        id="comment-all"
                        className="scale-150"
                      />
                      <Label
                        htmlFor="comment-all"
                        className="text-[16px] font-medium text-foreground cursor-pointer"
                      >
                        Tắt
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              {/* GIF Comment Permission Section */}
              <div className="space-y-4 pb-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-foreground">
                    Cho phép bình luận bằng file GIF của
                  </h2>
                  <Switch
                    className="scale-125 cursor-pointer"
                    checked={gifCommentEnabled}
                    onCheckedChange={setGifCommentEnabled}
                  />
                </div>
                <p className="text-[12px] text-muted-foreground">
                  Mọi người sẽ có thể bình luận bằng file GIF về bài viết và
                  thước phim của bạn.
                </p>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="share-and-recycle"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Chia sẻ và tái sử dụng</h2>
              <div className="w-full max-w-2xl space-y-8">
                {/* Story Sharing Section */}
                <div className="space-y-4">
                  <h3 className="text-[16px] font-bold text-foreground">
                    Cho phép mọi người chia sẻ tin của bạn
                  </h3>
                  <div className="flex items-center justify-between border border-border rounded-3xl p-4">
                    <span className="text-base text-foreground">
                      Chia sẻ tin
                    </span>
                    <Switch defaultChecked className="scale-125" />
                  </div>
                  <p className="text-[12px] text-muted-foreground">
                    Khi bạn bật cái đặt này, mọi người có thể ưu tiên của bạn
                    trong tin nhân.
                  </p>
                </div>

                {/* Post & Video Sharing Section */}
                <div className="space-y-4">
                  <h2 className="text-[16px] font-bold text-foreground">
                    Cho phép mọi người chia sẻ bài viết và thước phim của bạn
                  </h2>
                  <div className="border border-border rounded-3xl p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Chia sẻ bài viết và thước phim lên tin
                      </span>
                      <Switch defaultChecked className="scale-125" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Đăng lại bài viết và thước phim
                      </span>
                      <Switch defaultChecked className="scale-125" />
                    </div>
                  </div>
                </div>

                {/* External Sharing Section */}
                <div className="space-y-4">
                  <h2 className="text-[16px] font-bold text-foreground">
                    Cho phép mọi người chia sẻ ra bên ngoài
                  </h2>

                  <div className="space-y-3">
                    <h3 className="text-base text-foreground">
                      Trang web nhúng
                    </h3>
                    <p className="text-[12px] text-muted-foreground">
                      Khi bạn bật cái đặt này, trang có nhận hoạc bài viết công
                      khai của bạn có thể hiển thị bên ngoài Instagram, bao gồm
                      cả trong bài viết và blog.{" "}
                      <a
                        href="https://help.instagram.com/620154495870484"
                        className="text-blue-600 hover:underline"
                      >
                        Tìm hiều thêm
                      </a>
                    </p>
                  </div>

                  <div className="border border-border rounded-3xl p-4">
                    <RadioGroup defaultValue="all">
                      <div className="flex items-center space-x-3 py-2">
                        <RadioGroupItem value="off" id="external-off" />
                        <Label
                          htmlFor="external-off"
                          className="text-base font-medium cursor-pointer"
                        >
                          Bật
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 py-2">
                        <RadioGroupItem value="all" id="external-all" />
                        <Label
                          htmlFor="external-all"
                          className="text-base font-medium cursor-pointer"
                        >
                          Tất
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="limit"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-5">
              <h2 className="font-bold text-[20px]">Tài khoản đã hạn chế</h2>
              <Dialog>
                <p className="text-gray-500 text-[14px] w-165">
                  Bảo vệ bản thân khỏi những hoạt động tương tác không mong muốn
                  mà không phải chặn hay bỏ theo dõi người mà bạn biết. Bạn có
                  thể hạn chế họ bất cứ lúc nào từ trang cá nhân của họ.{" "}
                  <DialogTrigger className="text-blue-800 cursor-pointer">
                    Cách hoạt động
                  </DialogTrigger>
                </p>
                <DialogContent className="w-150 -mt-15 rounded-4xl p-0">
                  <DialogDescription className="text-black text-[16px] text-center pt-5 font-medium">
                    Cách hoạt động của tính năng Bạn thân
                  </DialogDescription>
                  <Separator />
                  <div className="px-7 py-3 flex flex-col gap-5 pb-10">
                    <div className="flex gap-5">
                      <UserRoundX />
                      <div className="flex flex-col">
                        <span className="text-[14px]">
                          Bảo vệ bản thân khỏi tương tác không mong muốn
                        </span>
                        <span className="text-gray-500 text-[14px] w-120">
                          Tạm thời giới hạn tương tác của ai đó mà không cần
                          chặn hay bỏ theo dõi họ. Chúng tôi sẽ không cho họ
                          biết là bạn đã hạn chế họ.
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <MessageCircle />
                      <div className="flex flex-col text-[14px]">
                        <span className="text-[14px]">
                          Xem lại bình luận của họ
                        </span>
                        <span className="text-gray-500 w-120">
                          Chỉ bạn và người mà bạn hạn chế xem được bình luận mới
                          của họ trên bài viết của bạn. Để hiển thị cho mọi
                          người, hãy phê duyệt từng bình luận.
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <UserCog />
                      <div className="flex flex-col">
                        <span className="text-[14px]">
                          Ẩn trạng thái hoạt động
                        </span>
                        <span className="text-gray-500 text-[14px] w-120">
                          Đoạn chat của họ sẽ được chuyển vào phần Tin nhắn đang
                          chờ, vì vậy họ sẽ không biết khi nào bạn online hoặc
                          đọc tin nhắn của họ.
                        </span>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <p className="text-center text-gray-500 text-[14px]">
              Bạn chưa hạn chế bất kỳ ai.
            </p>
            <Footer />
          </TabsContent>
          <TabsContent
            value="hide-word"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Từ bị ẩn</h2>
              <div className="space-y-8 max-w-2xl">
                {/* Hide Comments Section */}
                <h3 className="text-[16px] font-bold text-foreground">
                  Bình luận và tin nhắn đang chờ không mong muốn
                </h3>
                <div className="space-y-4 border border-border rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold text-foreground">
                        Ấn bình luận
                      </h3>
                      <p className="text-[12px] text-muted-foreground">
                        Các bình luận có khả năng mang tính xúc phạm, gây hiểu
                        nhầm hoặc spam sẽ bị chuyển đến một phần riêng. Mọi
                        người đều xem được các bình luận này và bạn có thể bỏ ấn
                        bình luận và bài viết của mình bất cứ lúc nào.{" "}
                        <a
                          href="https://help.instagram.com/700284123459336"
                          className="text-blue-600 hover:underline"
                        >
                          Tìm hiểu thêm
                        </a>
                      </p>
                    </div>
                    <Switch
                      defaultChecked
                      className="scale-125 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Advanced Comment Filtering */}
                <div className="space-y-4 border border-border rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold text-foreground">
                        Lộc bình luận nâng cao
                      </h3>
                      <p className="text-[12px] text-muted-foreground">
                        Chúng tôi sẽ tự động ấn thêm các bình luận khác đặp ứng
                        tiêu chí của mình.
                      </p>
                    </div>
                    <Switch className="scale-125 cursor-pointer" />
                  </div>
                </div>

                {/* Hide Pending Messages */}
                <div className="space-y-4 border border-border rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold text-foreground">
                        Ấn tin nhân đang chờ
                      </h3>
                      <p className="text-[12px] text-muted-foreground">
                        Các tin nhân đang chờ có khả năng mang tính xúc phạm,
                        spam hoặc lừa đảo sẽ bị chuyển đến thư mục tin nhân đang
                        chờ. Chúng tôi cũng sẽ không thông báo về những tin nhân
                        này.
                      </p>
                    </div>
                    <Switch className="scale-125 cursor-pointer" />
                  </div>
                </div>

                {/* Custom Rules Section */}
                <div className="space-y-8">
                  <h3 className="text-[16px] font-bold text-foreground">
                    Từ ngủ tùy chính cho tin nhân và bình luận
                  </h3>
                  <div className="space-y-4 border border-border rounded-3xl p-6">
                    {/* Manage Custom Words */}
                    <div className="flex items-center justify-between cursor-pointer py-3 hover:bg-accent/50 px-2 rounded">
                      <span className="font-medium text-foreground">
                        Quản lý từ và cụm từ tùy chính
                      </span>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>

                    {/* Hide Comments in Custom Rules */}
                    <div className="pt-4 space-y-4 border-t border-border">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <h3 className="font-medium text-foreground">
                            Ấn bình luận
                          </h3>
                          <p className="text-[12px] text-muted-foreground">
                            Hệ thống sẽ lọc bỏ các bình luận chứa từ, cụm từ
                            hoặc biểu tượng cảm xúc trong danh sách tùy chính
                            của bạn và các phiên bản sai chính tả tương tự của
                            những từ/cụm từ đó. Những bình luận này chỉ hiển thị
                            với tác giả.
                          </p>
                        </div>
                        <Switch className="scale-125 cursor-pointer" />
                      </div>
                    </div>

                    {/* Hide Pending Messages in Custom Rules */}
                    <div className="pt-4 space-y-4 border-t border-border">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <h3 className="font-medium text-foreground">
                            Ấn tin nhân đang chờ
                          </h3>
                          <p className="text-[12px] text-muted-foreground">
                            Hệ thống sẽ ấn các tin nhân đang chờ chứa các từ
                            trong danh sách của bạn.
                          </p>
                        </div>
                        <Switch className="scale-125 cursor-pointer" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="off-account"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Tài khoản bạn tắt</h2>
              <p className="text-center text-gray-500 text-[14px]">
                Bạn chưa tắt tài khoản nào
              </p>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="choose-content"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Tùy chọn nội dung</h2>
              <div>
                <h3 className="text-[16px] font-bold mb-8">
                  Nội dung của tài khoản bạn không theo dõi
                </h3>
                <div className="w-full border rounded-3xl p-5 flex flex-col gap-5">
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Nội dung nhạy cảm</span>
                    <ChevronRight />
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="likes-and-shares"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">
                Số lượt thích và lượt chia sẻ
              </h2>
              <div className="flex flex-col gap-10">
                <div className="w-full text-[16px] flex flex-col gap-5">
                  <div className="flex justify-between items-center">
                    <span>Ẩn số lượt thích và lượt chia sẻ</span>
                    <Switch className="scale-125 cursor-pointer" />
                  </div>
                </div>
                <p className="text-[12px] text-gray-500 max-w-3xl">
                  Trên Instagram, số lượt thích trên bài viết và thước phim của
                  tài khoản khác sẽ bị ẩn. Bạn có thể ẩn số lượt thích trên bài
                  viết và thước phim của mình bằng cách đi đến phần Cài đặt nâng
                  cao trước khi chia sẻ.
                </p>
                <p className="text-[12px] text-gray-500 max-w-3xl -mt-5">
                  Trên Threads, hệ thống sẽ ẩn số lượt thích, lượt xem, lượt
                  đăng lại và lượt trích dẫn trên bài viết của những trang cá
                  nhân khác. Để ẩn các số liệu này trên chính bài viết của mình,
                  bạn có thể mở menu của từng bài viết.{" "}
                  <a
                    href="https://help.instagram.com/113355287252104"
                    className="text-[12px] text-blue-800 "
                  >
                    Tìm hiểu thêm
                  </a>
                </p>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="subscription-package"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="min-h-screen bg-background">
              {/* Empty State Section */}
              <div className="flex flex-col items-center justify-center pt-20 pb-12 px-4">
                <div className="mb-6">
                  <div className="w-32 h-32 rounded-full border-transparent bg-linear-to-br from-orange-400 via-pink-500 to-purple-600 flex items-center justify-center">
                    <div className="w-28 h-28 rounded-full bg-background flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-pink-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
                  Không có gọi đăng ký nào
                </h1>
                <p className="text-muted-foreground text-center max-w-md">
                  Bạn không có gọi đăng ký nào có hiệu lực.
                </p>
              </div>

              <hr className="border-border" />

              {/* Settings Section */}
              <div className="px-4 py-8">
                <h2 className="text-lg font-bold text-foreground mb-6">
                  Cài đặt
                </h2>

                <div className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer transition-colors rounded-lg">
                  <div className="flex items-center gap-3">
                    <LifeBuoy className="w-6 h-6 text-foreground" />
                    <span className="text-base text-foreground font-medium">
                      Trợ giúp và hỗ trợ
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="stored-and-download"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Lưu trữ và tải xuống</h2>
              <div className="w-full border rounded-3xl px-5 py-7 flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <span>Lưu tin vào kho lưu trữ</span>
                  <Switch defaultChecked className="scale-125 cursor-pointer" />
                </div>
              </div>
              <p className="text-[12px] text-gray-500 max-w-3xl">
                Tự động lưu ảnh và video vào kho lưu trữ để bạn không phải lưu
                vào điện thoại. Chỉ bạn mới xem được kho lưu trữ của mình.
              </p>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="accessibility"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Trợ năng</h2>
              <div className="w-full border rounded-3xl px-5 py-7 flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <span>Giảm chuyển động</span>
                  <Switch className="scale-125 cursor-pointer" />
                </div>
              </div>
              <p className="text-[12px] text-gray-500 max-w-3xl">
                Giảm chuyển động cho các hiệu ứng hình ảnh trong đoạn chat.
              </p>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="languages"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="w-full mx-auto space-y-6">
              {/* Header Section */}
              <h2 className="font-bold text-[20px]">Tùy chọn ngôn ngữ</h2>

              <div className="space-y-2">
                <h3 className="text-[16px] font-bold text-foreground">
                  Ngôn ngữ ứng dụng
                </h3>
                <p className="text-sm text-muted-foreground">
                  Xem các nút, tiêu đề và văn bản khác trên Instagram bằng ngôn
                  ngữ và dùng của bạn.
                </p>
              </div>

              {/* Command Component for Language Selection */}
              <Command className="rounded-lg overflow-hidden">
                <CommandInput
                  placeholder="Tìm kiếm"
                  className="h-10 border-0 text-foreground placeholder:text-muted-foreground"
                />
                <CommandEmpty>Không tìm thấy ngôn ngữ nào.</CommandEmpty>
                <CommandList className="max-h-96">
                  <CommandGroup>
                    <RadioGroup
                      value={selectedLanguage}
                      onValueChange={setSelectedLanguage}
                    >
                      {languages.map((language) => (
                        <CommandItem
                          key={language.id}
                          value={language.id}
                          onSelect={(currentValue) => {
                            setSelectedLanguage(currentValue);
                          }}
                          className="flex items-center gap-3 px-4 py-3 cursor-pointer"
                        >
                          <RadioGroupItem
                            value={language.id}
                            id={language.id}
                          />
                          <Label
                            htmlFor={language.id}
                            className="flex-1 cursor-pointer text-foreground font-medium"
                          >
                            {language.name}
                          </Label>
                        </CommandItem>
                      ))}
                    </RadioGroup>
                  </CommandGroup>
                </CommandList>
              </Command>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="website-permissions"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Quyền trên trang web</h2>
              <div className="w-full border rounded-3xl px-5 py-6 flex flex-col gap-5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Ứng dụng và trang web</span>
                  <ChevronRight />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="tools-and-account-types"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">
                Công cụ và loại tài khoản
              </h2>
              <div className="flex flex-col gap-7">
                <h3 className="font-bold text-[16px]">Loại tài khoản</h3>
                <div className="w-full border rounded-3xl px-5 py-7 flex flex-col gap-5">
                  <div className="flex justify-between items-center">
                    <span>Chuyển sang tài khoản công việc</span>
                    <ChevronRight />
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="helps"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Trợ giúp</h2>
              <div className="w-full border rounded-3xl px-5 py-6 flex flex-col gap-5">
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Trung tâm trợ giúp</span>
                  <ChevronRight />
                </div>
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Trạng thái tài khoản</span>
                  <ChevronRight />
                </div>
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Trợ giúp về bảo mật và quyền riêng tư</span>
                  <ChevronRight />
                </div>
                <div className="flex justify-between items-center cursor-pointer">
                  <span>Yêu cầu hỗ trợ</span>
                  <ChevronRight />
                </div>
                <div className="flex justify-between items-center cursor-pointer">
                  <div className="flex flex-col">
                    <span>Hãy cho chúng tôi biết ý kiến của bạn</span>
                    <span className="text-gray-500 text-[12px]">
                      Bạn hài lòng hay không hài lòng đến mức nào với sự trợ
                      giúp mà mình nhận được để giải quyết vấn đề này?
                    </span>
                  </div>
                  <ChevronRight />
                </div>
              </div>
            </div>
            <Footer />
          </TabsContent>
          <TabsContent
            value="account-state"
            className="h-screen overflow-y-scroll pt-10 flex-1 px-20 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-10">
              <h2 className="font-bold text-[20px]">Trạng thái tài khoản</h2>
              <div className="flex flex-col gap-5">
                <div className="ts-user-info rounded-2xl w-full bg-[#F3F5F7] p-3 flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <div className="ts-user-avt">
                      <Avatar className="w-15 h-15">
                        {userInfo.info?.data?.profilePicture ? (
                          <img src={userInfo.info?.data?.profilePicture} />
                        ) : (
                          ""
                        )}
                        <AvatarFallback className="bg-gray-200">
                          <User />
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    {/* End User Avt */}
                    <div className="flex flex-col">
                      <span className="font-bold">
                        {userInfo?.info?.data?.username}
                      </span>
                      <span className="text-gray-500">
                        {userInfo?.info?.data?.fullName}
                      </span>
                    </div>
                  </div>
                </div>
                {/* End User Info */}
                <p className="text-[14px] max-w-3xl">
                  Xem mọi hành động mà Instagram đã thực hiện khi tài khoản hoặc
                  nội dung của bạn không tuân thủ tiêu chuẩn của chúng tôi.{" "}
                  <a
                    className="text-blue-700 hover:underline"
                    href="https://help.instagram.com/539126347315373"
                  >
                    Tìm hiểu thêm về Trạng thái tài khoản
                  </a>
                </p>
                <section className="space-y-6">
                  <div className="space-y-4">
                    {[
                      {
                        icon: MessageSquare,
                        title: "Nội dung bị gở và văn đề khi nhận tin",
                      },
                      {
                        icon: Search,
                        title: "Tính năng bạn không sử dụng được",
                      },
                    ].map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <button
                          key={index}
                          className="w-full flex items-center justify-between p-4 cursor-pointer rounded-lg hover:bg-muted transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-6 h-6 text-foreground" />
                            <span className="text-sm font-medium text-foreground">
                              {feature.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 text-lg">✓</span>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
            <Footer />
          </TabsContent>
        </div>
        {/* End Ts Right Col */}
      </Tabs>
    </div>
  );
}

export default AccountEditPage;
