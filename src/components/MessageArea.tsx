import {
  CircleAlert,
  Mic,
  Phone,
  Smile,
  Video,
  Image,
  Sticker,
} from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Input } from "./ui/input";
import EmojiPicker from "emoji-picker-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

function MessageArea() {
  return (
    <div className="bg-white flex flex-col justify-between h-screen flex-1">
      <div className="ts-header flex w-full border-b p-5 items-center justify-between">
        <div className="flex items-center">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-52.5" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
        <div className="flex gap-3">
          <Phone className="hover:scale-110 cursor-pointer" />
          <Video className="hover:scale-110 cursor-pointer" />
          <CircleAlert className="hover:scale-110 cursor-pointer" />
        </div>
      </div>
      {/* End Header */}
      <div className="ts-msg-area flex-1"></div>
      {/* End Msg Area */}
      <div className="ts-footer border rounded-full px-3 py-1 m-3 flex justify-between items-center">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Smile className="hover:scale-110 cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <EmojiPicker />
          </DropdownMenuContent>
        </DropdownMenu>
        <Input
          placeholder="Nhắn tin..."
          className="border-none shadow-none flex-1 focus-visible:ring-0 text-[20px]"
        />
        <div className="flex gap-3 items-center">
          <Mic className="hover:scale-110 cursor-pointer" />
          <div>
            <label htmlFor="img">
              <Image className="hover:scale-110 cursor-pointer" />
            </label>
            <input type="file" id="img" className="hidden" />
          </div>
          <Sticker className="hover:scale-110 cursor-pointer" />
        </div>
      </div>
      {/* End Footer */}
    </div>
  );
}

export default MessageArea;
