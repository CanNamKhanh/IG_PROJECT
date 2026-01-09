import { Button } from "@/components/ui/button";
import { PenSquare, Send } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

function MessagePage() {
  return (
    <div className="flex">
      <Command className="border-r h-screen pt-10 px-5 w-100">
        <div className="flex justify-between">
          <h2 className="font-bold text-[18px] mb-3 ml-2">Username...</h2>
          <PenSquare className="scale-120 hover:scale-125 cursor-pointer" />
        </div>
        <CommandInput placeholder="Tìm kiếm" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Tin nhắn">
            <CommandItem>Calendar</CommandItem>
            <CommandItem>Search Emoji</CommandItem>
            <CommandItem>Calculator</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <div className="w-screen h-screen absolute left-0 flex items-center -z-9999">
        <div className="flex flex-col justify-center items-center mx-auto">
          <div className="js-wrapper w-20 h-20 flex justify-center items-center bg-[#F3F5F7] rounded-full border-black border-2">
            <Send className="scale-150" />
          </div>
          <div className="flex flex-col justify-center items-center my-5">
            <h2 className="text-2xl text-black font-medium">
              Tin nhắn của bạn
            </h2>
            <p>Gửi ảnh và tin nhắn riêng tư cho bạn bè hoặc nhóm</p>
          </div>
          <Button className="text-white bg-[#4A5DF9]">Gửi tin nhắn</Button>
        </div>
      </div>
    </div>
  );
}

export default MessagePage;
