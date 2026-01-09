import { Button } from "@/components/ui/button";
import { CircleAlert } from "lucide-react";

function NotFound() {
  return (
    <div className="w-screen h-screen absolute left-0 flex items-center -z-9999">
      <div className="flex flex-col justify-center items-center mx-auto">
        <div className="js-wrapper w-20 h-20 flex justify-center items-center bg-[#F3F5F7] rounded-full">
          <CircleAlert />
        </div>
        <div className="flex flex-col justify-center items-center my-5">
          <h2 className="text-2xl text-black font-medium">
            Profile không hiển thị
          </h2>
          <p>Có thể liên kết hỏng hoặc trang cá nhân đã bị gỡ</p>
        </div>
        <Button className="text-white bg-[#4A5DF9]">
          Xem thêm trên Instagram
        </Button>
      </div>
    </div>
  );
}

export default NotFound;
