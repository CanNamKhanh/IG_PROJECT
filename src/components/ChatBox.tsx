import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import type { AppDispatch, RootState } from "@/stores/store";
import { DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { ChevronLeft, Maximize2, Send, SquarePen, User } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import { CommandItem } from "./ui/command";
import { setCurrentConversation } from "@/reducers/conversationsSlice";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

function ChatBox() {
  const [newMsgBoxState, setNewMsgBoxState] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const toggleNewMsgBox = () => {
    setNewMsgBoxState(!newMsgBoxState);
  };
  const location = useLocation();
  const hiddenChatBoxWhenInMsgPage =
    location.pathname === "/message" ? "hidden" : "";

  const conversations = useSelector((state: RootState) => {
    // console.log(state?.conversations?.conversations?.conversations);

    return state?.conversations?.conversations?.conversations;
  });

  return (
    <>
      <Dialog modal={false}>
        <DialogTrigger
          asChild
          className={`w-65 h-15 ${hiddenChatBoxWhenInMsgPage}`}
        >
          <button className="fixed bottom-8 right-10 z-50 flex items-center gap-3 shadow-[0_0_40px_rgba(0,0,0,0.20)] rounded-full bg-white px-4 py-3 cursor-pointer justify-between">
            <div className="flex gap-3 items-center">
              <Send className="h-5 w-5" />
              <span className="font-medium">Tin nhắn</span>
            </div>
            <div className="flex -space-x-2">
              <img
                className="h-6 w-6 rounded-full border"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQekRSIlVT8Kf6ETDgr19YxvNCQP3HmRW_3Sw&s"
              />
              <img
                className="h-6 w-6 rounded-full border"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQekRSIlVT8Kf6ETDgr19YxvNCQP3HmRW_3Sw&s"
              />
              <img
                className="h-6 w-6 rounded-full border"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQekRSIlVT8Kf6ETDgr19YxvNCQP3HmRW_3Sw&s"
              />
            </div>
          </button>
        </DialogTrigger>
        <DialogContent
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-50 h-130 w-95 max-w-none translate-x-90 -translate-y-50 rounded-2xl shadow-2xl transform duration-0 px-0"
        >
          {newMsgBoxState ? (
            <>
              <DialogHeader className="">
                <DialogTitle className="text-[16px] font-medium border-b-2 pb-5 pl-5 flex gap-2">
                  <ChevronLeft
                    onClick={toggleNewMsgBox}
                    className="scale-120 cursor-pointer"
                  />
                  Tin nhắn mới
                </DialogTitle>
              </DialogHeader>
            </>
          ) : (
            <>
              <DialogHeader className="">
                <DialogTitle className="text-[16px] font-medium border-b-2 pb-5 pl-5 flex justify-between">
                  Tin nhắn
                  <NavLink className="mr-16 hover:scale-110" to={"/message"}>
                    <Maximize2 />
                  </NavLink>
                </DialogTitle>
              </DialogHeader>
              <DialogContent>
                {Array.isArray(conversations) &&
                  conversations.map((item: any) => {
                    // console.log(item);
                    return (
                      <CommandItem
                        key={item._id}
                        onSelect={() => {
                          dispatch(setCurrentConversation(item._id));
                        }}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                            <AvatarImage
                              src={`${import.meta.env.VITE_BASE_URL}${item.participants[0].profilePicture}`}
                              className="object-cover"
                            />
                            <AvatarFallback>
                              <User />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {item.participants[0].username}
                            </span>
                            <span className="text-[14px] text-gray-500">
                              {item?.lastMessage?.content}
                            </span>
                          </div>
                        </div>
                      </CommandItem>
                    );
                  })}
              </DialogContent>
              <div
                onClick={toggleNewMsgBox}
                className="w-15 h-15 fixed bottom-5 cursor-pointer hover:bg-gray-300 right-5 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.20)] flex justify-center items-center"
              >
                <SquarePen />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default ChatBox;
