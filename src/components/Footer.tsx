import { Copyright } from "lucide-react";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
function Footer() {
  return (
    <section className="max-w-3xl mx-auto px-4 flex flex-col justify-between items-center gap-5 mb-20">
      <div className="flex flex-wrap gap-3 mt-15 text-sm text-gray-500 justify-center">
        <a href="https://www.meta.com/about/?utm_source=about.meta.com&utm_medium=redirect">
          Meta
        </a>
        <a href="https://about.instagram.com/">Giới thiệu</a>
        <a href="https://about.instagram.com/blog/">Blog</a>
        <a href="https://about.instagram.com/about-us/careers">Việc làm</a>
        <a href="https://help.instagram.com/">Trợ giúp</a>
        <a href="https://developers.facebook.com/docs/instagram-platform">
          API
        </a>
        <a href="https://privacycenter.instagram.com/policy/?entry_point=ig_help_center_data_policy_redirect">
          Quyền riêng tư
        </a>
        <a href="https://help.instagram.com/581066165581870/">Điều khoản</a>
        <a href="https://www.instagram.com/explore/locations/">Vị trí</a>
        <a href="https://www.instagram.com/web/lite/">Instagram Lite</a>
        <a href="https://www.meta.ai/?utm_source=foa_web_footer">Meta AI</a>
        <a href="https://www.threads.com/">Threads</a>
        <a href="#">
          Tải thông tin người liên hệ & người không phải người dùng
        </a>
        <a href="#">Meta đã xác minh</a>
      </div>
      <div className="flex items-center gap-5">
        <div>
          <NativeSelect>
            <NativeSelectOption value="">Tiếng Việt</NativeSelectOption>
            <NativeSelectOption value="english">English</NativeSelectOption>
            <NativeSelectOption value="animal">Animal</NativeSelectOption>
          </NativeSelect>
        </div>
        <div className="flex text-sm text-gray-500 gap-1">
          <Copyright />
          2026 Instagram from Meta
        </div>
      </div>
    </section>
  );
}

export default Footer;
