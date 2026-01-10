import { Skeleton } from "@/components/ui/skeleton";
import {
  Bookmark,
  Copyright,
  Ellipsis,
  Heart,
  MessageCircle,
  Send,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function HomePage() {
  return (
    <div className="flex pt-5 fixed left-100">
      <div className="ts-posts-section flex flex-col w-[60%]">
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
        <div className="ts-posts w-[67%] ml-18 mt-10">
          <div className="ts-post-1">
            <div className="ts-post-avt flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-3 border-green-500 rounded-full cursor-pointer">
                  <img
                    className="w-full h-full object-cover rounded-full p-1"
                    src="https://m.media-amazon.com/images/I/51p4o3hNF0L._AC_SL1000_.jpg"
                    alt=""
                  />
                </div>
                <p className="font-medium text-[13px]">Johnny Sins</p>
              </div>
              <Ellipsis />
            </div>
            <div className="ts-post-pic">
              <img
                className="rounded-[5px] my-3 w-full"
                src="https://gcs.tripi.vn/public-tripi/tripi-feed/img/476320pcM/anh-mo-ta.png"
                alt=""
              />
            </div>
            <div className="ts-post-action flex justify-between w-full px-2 pb-2">
              <div className="flex gap-3">
                <Heart className="cursor-pointer hover:scale-110" />
                <MessageCircle className="cursor-pointer hover:scale-110" />
                <Send className="cursor-pointer hover:scale-110" />
              </div>
              <Bookmark className="cursor-pointer hover:scale-110" />
            </div>
            <div className="ts-post-des text-[13px] px-2">
              <p className="font-medium">999 lượt thích</p>
              <div className="flex gap-3">
                <p className="font-medium">Johnny Sins</p>
                <p>Hôm nay tôi làm bác sĩ!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Posts Sections */}
      <div className="ts-relationship-section w-[30%]">
        <div className="ts-user mt-5 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-52.5" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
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
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-52.5" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
            <a
              href="#"
              className="text-blue-700 font-medium hover:underline text-[12px] justify-between"
            >
              Theo dõi
            </a>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-52.5" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
            <a
              href="#"
              className="text-blue-700 font-medium hover:underline text-[12px] justify-between"
            >
              Theo dõi
            </a>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-52.5" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
            <a
              href="#"
              className="text-blue-700 font-medium hover:underline text-[12px] justify-between"
            >
              Theo dõi
            </a>
          </div>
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
