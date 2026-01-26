import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ChevronRight,
  EyeOff,
  PenSquare,
  Send,
  User,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import MessageArea from "@/components/MessageArea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { fetchConversations } from "@/middlewares/conversationsMiddleware";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/stores/store";
import { setCurrentConversation } from "@/reducers/conversationsSlice";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
type LeftView = "messages" | "waiting";
type ChatView = "empty" | "chat";

export default function MessagePage() {
  const dispatch = useDispatch<AppDispatch>();
  const [msgId, setMsgId] = useState("");
  const [curParId, setCurParId] = useState("");
  const [leftView, setLeftView] = useState<LeftView>("messages");
  const [chatView, setChatView] = useState<ChatView>("empty");

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) return;
    dispatch(fetchConversations(accessToken));
  }, []);

  const conversations = useSelector((state: RootState) => {
    // console.log(state?.conversations?.conversations?.conversations);

    return state?.conversations?.conversations?.conversations;
  });

  const auth = useSelector((state: RootState) => state.auth);

  return (
    <div className="h-screen w-full flex">
      {/* LEFT SIDEBAR */}
      <div className="w-[27%] border-r px-4 pt-10 shrink-0 flex flex-col relative h-full!">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">{auth?.info?.data?.username}</h2>

          <Dialog>
            <DialogTrigger asChild>
              <PenSquare className="cursor-pointer hover:scale-110" />
            </DialogTrigger>

            {/* NEW MESSAGE */}
            <DialogContent className="rounded-3xl w-140 h-120 p-0 flex flex-col">
              <DialogTitle className="h-17 text-center pt-5 border-b text-[16px] font-medium">
                Tin nhắn mới
              </DialogTitle>

              <DialogHeader className="flex-1 h-full">
                <Command className="flex-1 flex flex-col min-h-0">
                  <div className="px-5 pb-5">
                    <CommandInput
                      placeholder="Tìm kiếm"
                      className="rounded-full"
                    />
                  </div>

                  <Separator />

                  <CommandList className="flex-1 overflow-y-auto border mt-3 h-100">
                    <CommandEmpty>Không tìm thấy nội dung</CommandEmpty>

                    <CommandGroup heading="Gợi ý">
                      {[1, 2, 3].map((i) => (
                        <CommandItem key={i}>
                          <div className="flex items-center space-x-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-52.5" />
                              <Skeleton className="h-4 w-40" />
                            </div>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>

        {/* SEARCH */}
        <Command>
          <CommandInput placeholder="Tìm kiếm" />

          {/* LIST */}
          <CommandList className="flex-1 overflow-y-auto mt-3 h-full">
            <CommandEmpty>No results found.</CommandEmpty>
            {/* NORMAL MESSAGE LIST  */}
            {leftView === "messages" && (
              <CommandGroup heading="Tin nhắn">
                <button
                  onClick={() => setLeftView("waiting")}
                  className="text-sm text-gray-500 hover:underline cursor-pointer absolute right-7 top-36"
                >
                  Tin nhắn đang chờ
                </button>

                {Array.isArray(conversations) &&
                  conversations.map((item: any) => {
                    console.log(item);
                    return (
                      <CommandItem
                        key={item._id}
                        onSelect={() => {
                          dispatch(setCurrentConversation(item._id));
                          setChatView("chat");
                          setMsgId(item._id);
                          setCurParId(
                            item.participants[0]._id === auth?.info?.data?._id
                              ? item.participants[1]._id
                              : item.participants[0]._id,
                          );
                        }}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                            <AvatarImage
                              src={`${import.meta.env.VITE_BASE_URL}${
                                item.participants[0]._id ===
                                auth?.info?.data?._id
                                  ? item.participants[1].profilePicture
                                  : item.participants[0].profilePicture
                              }`}
                              className="object-cover"
                            />
                            <AvatarFallback>
                              <User />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {item.participants[0]._id ===
                              auth?.info?.data?._id
                                ? item.participants[1].username
                                : item.participants[0].username}
                            </span>
                            <span className="text-[14px] text-gray-500">
                              {item?.lastMessage?.content}
                            </span>
                          </div>
                        </div>
                      </CommandItem>
                    );
                  })}
              </CommandGroup>
            )}

            {/*  WAITING MESSAGE LIST */}
            {leftView === "waiting" && (
              <CommandGroup heading="Tin nhắn đang chờ">
                <button
                  onClick={() => setLeftView("messages")}
                  className="flex items-center gap-2 mb-2 text-sm text-gray-500 hover:underline absolute right-7 top-36 cursor-pointer"
                >
                  <ArrowLeft size={16} />
                  Quay lại
                </button>

                <CommandItem className="cursor-pointer flex flex-col items-start data-[selected=true]:bg-white">
                  <div className="flex items-center gap-3 hover:bg-gray-100 w-full rounded-full my-3 justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-15 h-15 rounded-full bg-gray-100 flex items-center justify-center">
                        <EyeOff size={18} />
                      </div>
                      <span>Tin nhắn đang chờ đã ẩn</span>
                    </div>
                    <ChevronRight className="mr-3" />
                  </div>
                  <p className="text-gray-500 text-[14px] w-full">
                    Chats will appear here after you send or receive a message
                  </p>
                </CommandItem>
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 flex">
        {chatView === "empty" && (
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center text-center">
              <div className="w-23 h-23 flex items-center justify-center rounded-full border-2 border-black mb-5">
                <Send className="scale-150" />
              </div>

              <h2 className="text-2xl font-medium mb-2">Tin nhắn của bạn</h2>

              <p className="text-gray-500 mb-4">
                Gửi ảnh và tin nhắn riêng tư cho bạn bè hoặc nhóm
              </p>

              <Button className="bg-blue-700 text-white hover:bg-blue-800">
                Gửi tin nhắn
              </Button>
            </div>
          </div>
        )}

        {chatView === "chat" && (
          <MessageArea conversationId={msgId} curParId={curParId} />
        )}
      </div>
    </div>
  );
}
