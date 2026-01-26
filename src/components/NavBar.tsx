import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  House,
  Search,
  Compass,
  SquarePlay,
  Circle,
  Send,
  Heart,
  Menu,
  Plus,
  Boxes,
  User,
  WandSparkles,
  ImagePlay,
  Settings,
  Bookmark,
  AtSign,
  Phone,
  Sun,
  MessageSquareWarning,
  SquareActivity,
  Instagram,
  ArrowLeft,
  Smile,
  MapPin,
  UserPlus,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";
import { toggleSearch } from "@/reducers/searchSlice";
import { toggleNotification } from "@/reducers/notificationSlice";
import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "@/stores/store";
import { fetchUserInfo } from "@/middlewares/authMiddleware";
import { Avatar } from "@radix-ui/react-avatar";
import { AvatarFallback, AvatarImage } from "./ui/avatar";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import EmojiPicker from "emoji-picker-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Switch } from "./ui/switch";
import { fetchCreatePosts } from "@/middlewares/postsMiddleware";
import { toast } from "sonner";
import { handleLogout } from "@/services/authService";

interface SearchState {
  search: {
    isOpen: boolean;
  };
}

interface NotificationState {
  notification: {
    isOpen: boolean;
  };
}

type ClassNameFunction = () => string;

const schema = z.object({
  bio: z
    .string()
    .min(10, { message: "Tiêu đề phải chứa ít nhất 10 ký tự" })
    .or(z.literal("")),

  image: z
    .any()
    .transform((files) => files?.[0])
    .refine((file) => !file || file instanceof File, {
      message: "File không hợp lệ",
    })
    .refine((file) => !file || file.size <= 5 * 1024 * 1024, "Ảnh tối đa 5MB")
    .refine(
      (file) =>
        !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Chỉ chấp nhận JPG, PNG, WEBP",
    ),
});

type FormData = z.infer<typeof schema>;

function NavBar() {
  const navigate = useNavigate();
  const [fileName, setFileName] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const searchState = useSelector((state: SearchState) => {
    // console.log(state);
    return state.search.isOpen;
  });
  const notificationState = useSelector((state: NotificationState) => {
    // console.log(state);
    return state.notification.isOpen;
  });

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });
  const bioValue = watch("bio") || "";

  const [preview, setPreview] = useState<string | null>(null);
  const [bioOpen, setBioOpen] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setPreview(URL.createObjectURL(selectedFile));
    setFileName(URL.createObjectURL(selectedFile));
  };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleSearchToggle = () => {
    dispatch(toggleSearch());
    if (notificationState === true) {
      dispatch(toggleNotification());
    }
  };
  const handleNotificationToggle = () => {
    dispatch(toggleNotification());
    if (searchState === true) {
      dispatch(toggleSearch());
    }
  };

  const handleCreatePost = async (data: any) => {
    const formData = new FormData();
    formData.append("file", data.image);
    formData.append("caption", data.bio);

    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;

    try {
      const res = await dispatch(
        fetchCreatePosts({ accessToken, formData }),
      ).unwrap();
      console.log("created");

      if (res) {
        toast.success("Đăng bài thành công");
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      }
    } catch (err) {
      toast.error("Đã xảy ra lỗi, vui lòng kiểm tra lại sau!");
    }
  };

  const { pathname } = useLocation();
  const path = pathname.startsWith("/message");

  const toggleNavbar: ClassNameFunction = () => {
    if (!path && !searchState && !notificationState) {
      return "scale-x-100 opacity-100 w-auto";
    } else {
      return "scale-x-0 opacity-0 w-0";
    }
  };
  const toggleNavbarSize: ClassNameFunction = () => {
    if (!path && !searchState && !notificationState) {
      return "w-60";
    } else {
      return "w-18";
    }
  };

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;
    // console.log(JSON.parse(user).email);
    dispatch(fetchUserInfo(accessToken));
  }, []);
  const userInfo = useSelector((state: RootState) => {
    // console.log(state.auth);
    return state.auth;
  });

  const accessToken = !!localStorage.getItem("access_token");

  return (
    <div className="flex overflow-hidden h-screen">
      <div
        className={`bg-white pb-5 px-2 pt-10 sticky top-0 border-r transform transition-all duration-300 ease-linear z-50 ${toggleNavbarSize()}`}
      >
        <div>
          {!searchState && !notificationState && !path ? (
            <NavLink to={"/"} className="pointer-events-auto">
              <svg
                version="1.1"
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                viewBox="0 0 122.88 34.86"
                className="ml-5 w-27 cursor-pointer"
              >
                <g>
                  <path
                    className="st0"
                    fill="currentColor"
                    d="M6.32,0.12C3.81,1.17,1.04,4.15,0.17,7.88c-1.11,4.73,3.5,6.73,3.87,6.07c0.44-0.77-0.83-1.03-1.09-3.49 C2.62,7.3,4.1,3.76,5.95,2.21c0.34-0.29,0.33,0.11,0.33,0.86c0,1.33-0.07,13.26-0.07,15.75c0,3.37-0.14,4.43-0.39,5.49 c-0.25,1.07-0.66,1.79-0.35,2.06c0.34,0.31,1.82-0.43,2.67-1.62c1.02-1.43,1.38-3.14,1.44-5c0.08-2.24,0.07-5.8,0.08-7.83 c0-1.86,0.03-7.31-0.03-10.59C9.61,0.52,7.38-0.32,6.32,0.12L6.32,0.12L6.32,0.12z M95.63,15.89c-0.08,1.75-0.47,3.12-0.95,4.09 c-0.93,1.87-2.87,2.45-3.69-0.24c-0.45-1.46-0.47-3.91-0.15-5.96c0.33-2.08,1.24-3.66,2.76-3.51 C95.1,10.41,95.79,12.33,95.63,15.89L95.63,15.89L95.63,15.89z M70.46,26.76c-0.02,2.91-0.48,5.46-1.46,6.2 c-1.39,1.05-3.27,0.26-2.88-1.86c0.34-1.88,1.97-3.8,4.34-6.14C70.46,24.96,70.47,25.49,70.46,26.76L70.46,26.76L70.46,26.76z M70.08,15.88c-0.08,1.6-0.5,3.2-0.95,4.1c-0.93,1.87-2.88,2.45-3.69-0.24c-0.55-1.84-0.42-4.22-0.15-5.72 c0.35-1.95,1.21-3.75,2.76-3.75C69.55,10.27,70.29,11.92,70.08,15.88L70.08,15.88L70.08,15.88z M55.5,15.85 c-0.09,1.69-0.42,3.1-0.95,4.13c-0.96,1.86-2.85,2.45-3.69-0.24c-0.6-1.93-0.4-4.57-0.15-6c0.37-2.12,1.3-3.61,2.76-3.47 C54.96,10.42,55.69,12.33,55.5,15.85L55.5,15.85L55.5,15.85z M122.32,17.82c-0.37,0-0.53,0.38-0.67,1.01 c-0.48,2.2-0.98,2.7-1.63,2.7c-0.72,0-1.37-1.09-1.54-3.27c-0.13-1.72-0.11-4.87,0.06-8.02c0.03-0.65-0.14-1.28-1.88-1.91 c-0.75-0.27-1.83-0.67-2.37,0.63c-1.52,3.68-2.12,6.6-2.26,7.78c-0.01,0.06-0.08,0.07-0.1-0.07c-0.09-0.95-0.29-2.68-0.31-6.3 c0-0.71-0.15-1.31-0.94-1.8c-0.51-0.32-2.04-0.89-2.6-0.21c-0.48,0.55-1.04,2.03-1.61,3.79c-0.47,1.43-0.8,2.39-0.8,2.39 s0.01-3.85,0.01-5.31c0-0.55-0.38-0.73-0.49-0.77c-0.51-0.15-1.52-0.4-1.95-0.4c-0.53,0-0.66,0.3-0.66,0.73 c0,0.06-0.08,5.07-0.08,8.58c0,0.15,0,0.32,0,0.5c-0.29,1.61-1.24,3.8-2.28,3.8c-1.03,0-1.52-0.92-1.52-5.09 c0-2.44,0.07-3.5,0.11-5.26c0.02-1.02,0.06-1.8,0.06-1.97c-0.01-0.54-0.95-0.82-1.38-0.92c-0.44-0.1-0.82-0.14-1.12-0.12 c-0.42,0.02-0.72,0.3-0.72,0.68c0,0.2,0,0.59,0,0.59c-0.54-0.85-1.42-1.45-2-1.62c-1.56-0.47-3.2-0.05-4.43,1.67 c-0.98,1.37-1.57,2.92-1.8,5.15c-0.17,1.63-0.11,3.28,0.19,4.68c-0.36,1.58-1.04,2.22-1.78,2.22c-1.08,0-1.86-1.76-1.77-4.79 c0.06-2,0.46-3.4,0.9-5.43c0.19-0.86,0.03-1.32-0.34-1.75c-0.35-0.4-1.09-0.6-2.16-0.35c-0.76,0.18-1.85,0.37-2.84,0.52 c0,0,0.06-0.24,0.11-0.66c0.26-2.21-2.15-2.03-2.91-1.33c-0.46,0.42-0.77,0.92-0.89,1.81c-0.19,1.42,0.97,2.09,0.97,2.09 c-0.38,1.74-1.31,4.01-2.27,5.65c-0.51,0.88-0.91,1.53-1.42,2.23c0-0.26,0-0.52,0-0.77c-0.01-3.66,0.04-6.53,0.06-7.57 c0.02-1.02,0.06-1.78,0.06-1.95c-0.01-0.4-0.24-0.55-0.72-0.74c-0.43-0.17-0.93-0.28-1.45-0.32C70.5,8.24,70.1,8.59,70.11,9 c0,0.08,0,0.56,0,0.56c-0.54-0.85-1.42-1.45-2-1.62c-1.56-0.46-3.2-0.05-4.43,1.67c-0.98,1.37-1.62,3.29-1.8,5.13 c-0.17,1.72-0.14,3.17,0.09,4.4c-0.25,1.23-0.96,2.52-1.77,2.52c-1.03,0-1.62-0.92-1.62-5.09c0-2.44,0.07-3.5,0.11-5.26 c0.02-1.02,0.06-1.8,0.06-1.97c-0.01-0.54-0.95-0.82-1.38-0.92c-0.46-0.11-0.85-0.14-1.15-0.12c-0.4,0.03-0.68,0.39-0.68,0.65v0.62 c-0.54-0.85-1.42-1.45-2-1.62c-1.56-0.46-3.19-0.05-4.43,1.67c-0.81,1.12-1.46,2.36-1.8,5.11c-0.1,0.79-0.14,1.54-0.13,2.23 c-0.32,1.97-1.75,4.25-2.91,4.25c-0.68,0-1.33-1.32-1.33-4.14c0-3.76,0.23-9.1,0.27-9.62c0,0,1.47-0.02,1.76-0.03 c0.73-0.01,1.4,0.01,2.38-0.04c0.49-0.02,0.96-1.79,0.46-2c-0.23-0.1-1.85-0.19-2.5-0.2c-0.54-0.01-2.05-0.12-2.05-0.12 s0.14-3.55,0.17-3.92c0.03-0.31-0.38-0.47-0.61-0.57c-0.56-0.24-1.07-0.35-1.67-0.48c-0.83-0.17-1.2,0-1.27,0.69 c-0.11,1.06-0.17,4.16-0.17,4.16c-0.61,0-2.68-0.12-3.28-0.12c-0.56,0-1.17,2.42-0.39,2.45c0.9,0.03,2.46,0.06,3.49,0.1 c0,0-0.05,5.44-0.05,7.11c0,0.18,0,0.35,0,0.52c-0.57,2.97-2.58,4.57-2.58,4.57c0.43-1.96-0.45-3.44-2.04-4.69 c-0.58-0.46-1.74-1.33-3.03-2.29c0,0,0.75-0.74,1.41-2.22c0.47-1.05,0.49-2.25-0.66-2.52c-1.9-0.44-3.48,0.96-3.94,2.45 c-0.36,1.16-0.17,2.02,0.54,2.91c0.05,0.06,0.11,0.13,0.17,0.2c-0.43,0.83-1.02,1.94-1.52,2.81c-1.39,2.4-2.44,4.3-3.23,4.3 c-0.63,0-0.63-1.93-0.63-3.74c0-1.56,0.11-3.9,0.21-6.32c0.03-0.8-0.37-1.26-1.04-1.67c-0.41-0.25-1.28-0.75-1.78-0.75 c-0.76,0-2.93,0.1-4.99,6.06c-0.26,0.75-0.77,2.12-0.77,2.12l0.04-7.16c0-0.17-0.09-0.33-0.29-0.44c-0.35-0.19-1.27-0.57-2.1-0.57 c-0.39,0-0.59,0.18-0.59,0.55L12.57,19.8c0,0.85,0.02,1.84,0.11,2.28c0.08,0.43,0.22,0.79,0.39,1s0.36,0.37,0.68,0.44 c0.3,0.06,1.93,0.27,2.02-0.35c0.1-0.75,0.11-1.56,0.96-4.58c1.33-4.7,3.08-6.99,3.89-7.8c0.14-0.14,0.31-0.15,0.3,0.08 c-0.04,1.03-0.16,3.6-0.24,5.79c-0.22,5.85,0.84,6.94,2.36,6.94c1.16,0,2.8-1.16,4.56-4.08c1.1-1.82,2.16-3.61,2.93-4.9 c0.53,0.49,1.13,1.02,1.73,1.59c1.39,1.32,1.85,2.57,1.54,3.76c-0.23,0.91-1.1,1.84-2.65,0.93c-0.45-0.27-0.65-0.47-1.1-0.77 c-0.24-0.16-0.62-0.21-0.84-0.04c-0.58,0.44-0.91,1-1.1,1.68c-0.18,0.67,0.49,1.03,1.18,1.34c0.6,0.27,1.89,0.51,2.71,0.54 c3.2,0.11,5.77-1.55,7.56-5.81c0.32,3.68,1.68,5.77,4.05,5.77c1.58,0,3.17-2.04,3.86-4.05c0.2,0.82,0.49,1.53,0.87,2.13 c1.82,2.89,5.36,2.27,7.13-0.19c0.55-0.76,0.63-1.03,0.63-1.03c0.26,2.31,2.12,3.12,3.19,3.12c1.2,0,2.43-0.56,3.29-2.51 c0.1,0.21,0.21,0.41,0.33,0.6c1.82,2.89,5.36,2.26,7.13-0.19c0.08-0.11,0.16-0.22,0.22-0.31l0.05,1.52c0,0-1.01,0.93-1.63,1.5 c-2.74,2.51-4.82,4.42-4.97,6.63c-0.2,2.83,2.1,3.88,3.83,4.02c1.84,0.15,3.42-0.87,4.39-2.3c0.85-1.25,1.41-3.95,1.37-6.62 c-0.02-1.07-0.04-2.42-0.06-3.88c0.96-1.12,2.04-2.53,3.04-4.18c1.09-1.8,2.25-4.22,2.85-6.1c0,0,1.01,0.01,2.09-0.06 c0.35-0.02,0.45,0.05,0.38,0.3c-0.08,0.31-1.36,5.27-0.19,8.58c0.8,2.26,2.62,2.99,3.69,2.99c1.26,0,2.46-0.95,3.11-2.36 c0.08,0.16,0.16,0.31,0.25,0.45c1.82,2.89,5.34,2.26,7.13-0.19c0.4-0.55,0.63-1.03,0.63-1.03c0.38,2.4,2.25,3.14,3.31,3.14 c1.11,0,2.17-0.46,3.02-2.48c0.04,0.89,0.09,1.62,0.18,1.85c0.05,0.14,0.37,0.32,0.6,0.4c1.02,0.38,2.05,0.2,2.44,0.12 c0.27-0.05,0.47-0.27,0.5-0.82c0.07-1.45,0.03-3.88,0.47-5.68c0.74-3.03,1.42-4.21,1.75-4.79c0.18-0.33,0.39-0.38,0.4-0.04 c0.02,0.7,0.05,2.75,0.33,5.5c0.21,2.03,0.49,3.22,0.7,3.6c0.61,1.08,1.37,1.13,1.99,1.13c0.39,0,1.21-0.11,1.14-0.8 c-0.04-0.34,0.03-2.41,0.75-5.4c0.47-1.95,1.26-3.71,1.55-4.35c0.11-0.24,0.15-0.05,0.15-0.01c-0.06,1.34-0.19,5.73,0.35,8.13 c0.74,3.25,2.89,3.62,3.63,3.62c1.59,0,2.9-1.21,3.34-4.41C122.95,18.42,122.79,17.82,122.32,17.82L122.32,17.82L122.32,17.82z M122.32,17.82L122.32,17.82L122.32,17.82L122.32,17.82z"
                  />
                </g>
              </svg>
            </NavLink>
          ) : (
            <NavLink to={"/"} className="pointer-events-auto">
              <Instagram
                className={`cursor-pointer ml-3 transform origin-left transition-all duration-300 ease-out ${
                  !searchState && !notificationState && !path
                    ? "scale-0 opacity-0"
                    : "scale-100 opacity-100"
                }`}
              />
            </NavLink>
          )}
        </div>
        <div className="w-full">
          <Tabs defaultValue="account" className="mt-6 w-full">
            <TabsList className="flex flex-col items-start gap-7 w-full">
              <div className="flex flex-col items-start w-full  ">
                <TabsTrigger
                  asChild
                  value="home"
                  className="data-[state=active]:bg-gray-100"
                >
                  <NavLink to={"/"}>
                    <House className="shrink-0" />
                    <span className={toggleNavbar()}>Trang chủ</span>
                  </NavLink>
                </TabsTrigger>
                <Button
                  onClick={handleSearchToggle}
                  className="select-none bg-white hover:bg-gray-100 w-full justify-start text-[17px] font-normal cursor-pointer focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground dark:text-muted-foreground flex h-[calc(100%-1px)] flex-1 items-center gap-4 rounded-md border border-transparent px-2 py-3.5 whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none"
                >
                  <Search className="shrink-0" />
                  <span className={toggleNavbar()}>Tìm kiếm</span>
                </Button>
                <TabsTrigger
                  asChild
                  value="explore"
                  className="data-[state=active]:bg-gray-100"
                >
                  <NavLink to={"/explore"} className="flex gap-4 items-center">
                    <Compass className="shrink-0" />
                    <span className={toggleNavbar()}>Khám phá</span>
                  </NavLink>
                </TabsTrigger>
                <TabsTrigger
                  value="reels"
                  className="data-[state=active]:bg-gray-100"
                >
                  <SquarePlay className="shrink-0" />
                  <span className={toggleNavbar()}>Reels</span>
                </TabsTrigger>
                <TabsTrigger
                  asChild
                  value="message"
                  className="data-[state=active]:bg-gray-100"
                >
                  <NavLink className="w-full" to={"/message"}>
                    <Send className="shrink-0" />
                    <span className={toggleNavbar()}>Tin nhắn</span>
                  </NavLink>
                </TabsTrigger>
                <Button
                  onClick={handleNotificationToggle}
                  className="select-none bg-white hover:bg-gray-100 w-full justify-start text-[17px] font-normal cursor-pointer focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground dark:text-muted-foreground flex h-[calc(100%-1px)] flex-1 items-center gap-4 rounded-md border border-transparent px-2 py-3.5 whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none"
                >
                  <Heart className="shrink-0" />
                  <span className={toggleNavbar()}>Thông báo</span>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger className="py-3.5 px-2 hover:bg-gray-100 rounded-[7px] select-none w-full text-black flex gap-4 cursor-pointer text-[17px]">
                    <Plus className="shrink-0" />
                    <span className={toggleNavbar()}>Tạo</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="ml-3">
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      <Dialog>
                        <DialogTrigger className="flex justify-between w-50 cursor-pointer">
                          Bài viết
                          <ImagePlay />
                        </DialogTrigger>
                        <DialogContent
                          className={`${bioOpen ? "w-200" : "w-120"} rounded-3xl ${preview ? "[&>button]:hidden" : ""}`}
                        >
                          <form onSubmit={handleSubmit(handleCreatePost)}>
                            <DialogHeader>
                              <DialogTitle className="mx-auto flex justify-between w-full items-center">
                                <ArrowLeft
                                  onClick={() => {
                                    (setPreview(null), setBioOpen(null));
                                  }}
                                  className={`cursor-pointer hover:scale-110 ${preview ? "block" : "hidden"}`}
                                />
                                <span className="mx-auto">
                                  Tạo bài viết mới
                                </span>
                                {bioOpen ? (
                                  <button
                                    type="submit"
                                    className={`cursor-pointer text-blue-700 hover:text-blue-800 text-[14px] ${preview ? "block" : "hidden"}`}
                                  >
                                    Chia sẻ
                                  </button>
                                ) : (
                                  <span
                                    onClick={() => {
                                      setBioOpen("true");
                                    }}
                                    className={`cursor-pointer text-blue-700 hover:text-blue-800 text-[14px] ${preview ? "block" : "hidden"}`}
                                  >
                                    Tiếp
                                  </span>
                                )}
                              </DialogTitle>
                              <Separator className="mt-5" />
                              <DialogDescription asChild>
                                <div className="h-105 flex justify-center items-center flex-col gap-5 relative">
                                  {preview ? (
                                    <div className="flex justify-between w-full h-full">
                                      <img
                                        src={preview}
                                        alt="preview"
                                        className="w-110 h-full object-contain"
                                      />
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
                                              {...register("bio")}
                                              maxLength={2200}
                                              placeholder="Viết chú thích..."
                                              onKeyDown={(e) =>
                                                e.stopPropagation()
                                              }
                                              className="w-full resize-none h-35 text-sm text-black leading-relaxed outline-none border-none placeholder:text-gray-400"
                                            />
                                            {errors?.bio?.message && (
                                              <span className="text-red-500 text-[12px]">
                                                {errors.bio.message}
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
                                            </DropdownMenu>

                                            <span className="text-xs text-gray-400">
                                              {bioValue.length}/2200
                                            </span>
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
                                          className="w-[89%] mx-auto mr-3 mt-1"
                                        >
                                          {/* Chia sẻ lên */}
                                          <AccordionItem
                                            value="share"
                                            className="border-none"
                                          >
                                            <AccordionTrigger className="text-base py-2.5 font-normal cursor-pointer text-black hover:no-underline">
                                              Chia sẻ lên
                                            </AccordionTrigger>

                                            <AccordionContent className="space-y-3">
                                              {/* Threads */}
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                  <Avatar className="w-8 h-8">
                                                    <AvatarFallback>
                                                      👤
                                                    </AvatarFallback>
                                                  </Avatar>

                                                  <div>
                                                    <span className="text-sm font-medium text-gray-400">
                                                      khanh3112006
                                                    </span>
                                                    <span className="text-xs text-gray-400">
                                                      Threads · Riêng tư
                                                    </span>
                                                  </div>
                                                </div>

                                                <Switch disabled />
                                              </div>

                                              {/* Facebook */}
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                  <Avatar className="w-8 h-8">
                                                    <AvatarFallback className="bg-blue-600 text-white">
                                                      f
                                                    </AvatarFallback>
                                                  </Avatar>

                                                  <div>
                                                    <span className="text-sm font-medium text-black">
                                                      C Nam Khanh
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                      Facebook · Công khai
                                                    </span>
                                                  </div>
                                                </div>

                                                <Switch defaultChecked />
                                              </div>
                                            </AccordionContent>
                                          </AccordionItem>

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

                                          {/* Cài đặt nâng cao */}
                                          <AccordionItem value="advanced">
                                            <AccordionTrigger className="text-base py-2.5 font-normal cursor-pointer text-black hover:no-underline">
                                              Cài đặt nâng cao
                                            </AccordionTrigger>

                                            <AccordionContent className="text-sm text-gray-500">
                                              Các tuỳ chọn nâng cao cho bài viết
                                            </AccordionContent>
                                          </AccordionItem>
                                        </Accordion>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <ImagePlay
                                        size={70}
                                        strokeWidth={1}
                                        color="black"
                                      />

                                      <span className="text-black text-xl">
                                        Kéo ảnh và video vào đây
                                      </span>
                                      <label
                                        htmlFor="file-upload"
                                        className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-4 py-2 cursor-pointer hover:bg-[#3046f1] text-white bg-[#4A5DF9] font-medium"
                                      >
                                        <span className="text-sm font-medium">
                                          {fileName
                                            ? fileName
                                            : "Chọn từ máy tính"}
                                        </span>
                                      </label>
                                      <Input
                                        {...register("image")}
                                        type="file"
                                        accept="image/*"
                                        id="file-upload"
                                        className="hidden"
                                        onChange={(e) => {
                                          register("image").onChange(e);
                                          handleChange(e);
                                        }}
                                      />
                                    </>
                                  )}
                                </div>
                              </DialogDescription>
                            </DialogHeader>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="flex justify-between">
                      AI
                      <WandSparkles />
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <TabsTrigger
                  value="password"
                  asChild
                  className="data-[state=active]:bg-gray-100"
                >
                  {accessToken ? (
                    <NavLink
                      to={"/user-info"}
                      className={`${toggleNavbar()} flex`}
                    >
                      <Avatar className="w-8 h-8 border border-black rounded-full overflow-hidden">
                        <AvatarImage
                          src={`${import.meta.env.VITE_BASE_URL}${userInfo?.info?.data?.profilePicture}`}
                          className="object-cover"
                        />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      Trang cá nhân
                    </NavLink>
                  ) : (
                    <NavLink to={"/login"} className={`${toggleNavbar()} flex`}>
                      <User className="shrink-0" />
                      Đăng nhập
                    </NavLink>
                  )}
                </TabsTrigger>{" "}
              </div>
              <div className="flex flex-col items-start w-full">
                <DropdownMenu>
                  <DropdownMenuTrigger className="py-3.5 px-2 hover:bg-gray-100 rounded-[7px] select-none w-full text-black flex gap-4 cursor-pointer text-[17px] h-13">
                    <Menu className="shrink-0" />
                    <span className={toggleNavbar()}>Xem thêm</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="ml-3 flex flex-col gap-3 rounded-2xl">
                    <div className="pt-3 pl-3 pr-3 flex flex-col gap-1 w-60">
                      <DropdownMenuItem>
                        <Settings />
                        Cài đặt
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <SquareActivity />
                        Hoạt động của bạn
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Bookmark />
                        Đã lưu
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Sun />
                        Chuyển chế độ
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <MessageSquareWarning />
                        Báo cáo sự cố
                      </DropdownMenuItem>
                    </div>
                    <DropdownMenuSeparator className="h-1" />
                    <div className="pl-3 pr-3 w-60">
                      <DropdownMenuItem>
                        <AtSign />
                        Threads
                      </DropdownMenuItem>
                    </div>
                    <DropdownMenuSeparator className="h-1" />
                    <div className="pl-3 pr-3 flex flex-col gap-1 w-60">
                      <DropdownMenuItem>Chuyển tài khoản</DropdownMenuItem>
                    </div>
                    <DropdownMenuSeparator />
                    <div className="pl-3 pr-3 w-60 mb-5">
                      <DropdownMenuItem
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
                      >
                        Đăng xuất
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="py-3.5 px-2 hover:bg-gray-100 rounded-[7px] select-none w-full text-black flex gap-4 cursor-pointer text-[17px] h-13">
                    <Boxes className="shrink-0" />
                    <span className={toggleNavbar()}>Cũng của Meta</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="ml-3 flex flex-col gap-3 rounded-2xl">
                    <div className="pt-3 pl-3 pr-3 flex flex-col gap-1 w-60">
                      <DropdownMenuItem>
                        <Circle strokeWidth={3} />
                        Meta AI
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <WandSparkles />
                        AI Studio
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Phone />
                        WhatsApp
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <AtSign />
                        Threads
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TabsList>
          </Tabs>
        </div>
      </div>
      {/* End NavBar */}
      <div
        className={`border h-screen rounded-r-2xl p-5 transform bg-white transition-all duration-300 ease-linear absolute ml-17.75 w-105 ${
          searchState ? "left-0" : "-left-125"
        } z-50`}
      >
        {searchState ? (
          <span className="text-2xl font-medium">Tìm kiếm</span>
        ) : (
          ""
        )}
        <Command className="mt-11">
          <CommandInput
            placeholder="Tìm kiếm"
            className="rounded-full bg-gray-100"
          />
          <CommandList className="mt-3">
            <CommandEmpty>Không tìm thấy nội dung</CommandEmpty>
            <CommandGroup heading="Mới đây">
              <CommandItem>Người dùng 1</CommandItem>
              <CommandItem>Người dùng 2</CommandItem>
              <CommandItem>Người dùng 3</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
      <div
        className={`border h-screen rounded-r-2xl p-5 bg-white transform transition-all duration-300 ease-linear absolute ml-17.75 w-105 ${
          notificationState ? "left-0" : "-left-125"
        } z-50`}
      >
        {notificationState ? (
          <span className="text-2xl font-medium">Thông báo</span>
        ) : (
          ""
        )}
        <Command className="mt-5">
          <CommandList className="mt-3">
            <CommandEmpty>Không tìm thấy nội dung</CommandEmpty>
            <CommandGroup heading="Tuần này">
              <CommandItem>Thông báo 1</CommandItem>
              <CommandItem>Thông báo 2</CommandItem>
              <CommandItem>Thông báo 3</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  );
}

export default NavBar;
