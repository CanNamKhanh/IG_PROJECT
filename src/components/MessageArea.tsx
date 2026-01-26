import {
  CircleAlert,
  Mic,
  Phone,
  Smile,
  Video,
  Image,
  Sticker,
} from "lucide-react";
import { Input } from "./ui/input";
import EmojiPicker from "emoji-picker-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import {
  fetchSendMessage,
  fetchMessages,
} from "@/middlewares/conversationsMiddleware";
import type { AppDispatch, RootState } from "@/stores/store";
import {
  emitStopTypingThunk,
  emitTypingThunk,
} from "@/middlewares/socketMiddleware";
import { addLocalMsg } from "@/reducers/conversationsSlice";

type MessageAreaProps = {
  conversationId: string;
  curParId: string;
};

function MessageArea({ conversationId, curParId }: MessageAreaProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [text, setText] = useState("");

  const accessToken = localStorage.getItem("access_token")!;

  useEffect(() => {
    dispatch(
      fetchMessages({
        conversationId: conversationId,
        accessToken,
      }),
    );
  }, [conversationId]);

  // const messages = useSelector((state: RootState) => {
  //   return state.conversations.messagesByConversation.undefined;
  // });

  const authId = useSelector((state: RootState) => {
    // console.log(state.auth.info.data._id);
    return state.auth.info.data._id;
  });

  const handleSend = (content: string) => {
    if (!content.trim()) return;

    const localMessage = {
      _id: "local-" + Date.now(),
      content,
      senderId: { _id: authId },
      pending: true,
    };

    dispatch(addLocalMsg({ conversationId, message: localMessage }));

    dispatch(
      fetchSendMessage({
        conversationId,
        recipientId: curParId,
        content,
        accessToken,
      }),
    );

    setText("");
  };

  const handleTyping = (value: string) => {
    setText(value);

    if (value) {
      dispatch(
        emitTypingThunk({
          conversationId,
          recipientId: curParId,
        }),
      );
    } else {
      dispatch(
        emitStopTypingThunk({
          conversationId,
          recipientId: curParId,
        }),
      );
    }
  };

  const messages = useSelector(
    (state: RootState) =>
      state.conversations.messagesByConversation[conversationId] ?? [],
  );

  return (
    <div className="bg-white flex flex-col justify-between h-screen flex-1">
      {/* HEADER */}
      <div className="ts-header flex w-full border-b p-5 items-center justify-between">
        <div className="flex gap-3">
          <Phone className="cursor-pointer" />
          <Video className="cursor-pointer" />
          <CircleAlert className="cursor-pointer" />
        </div>
      </div>

      {/* MESSAGE LIST */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages?.map((item: any) =>
          item?.senderId?._id === authId ? (
            <div
              key={item._id}
              className="bg-blue-500 text-white rounded-xl p-2 w-fit ml-auto"
            >
              {item.content}
            </div>
          ) : (
            <div key={item._id} className="bg-gray-200 rounded-xl p-2 w-fit">
              {item.content}
            </div>
          ),
        )}
      </div>

      {/* FOOTER */}
      <div className="ts-footer border rounded-full px-3 py-1 m-3 flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Smile className="cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <EmojiPicker onEmojiClick={(e) => setText((t) => t + e.emoji)} />
          </DropdownMenuContent>
        </DropdownMenu>

        <Input
          value={text}
          onChange={(e) => {
            (setText(e.target.value), handleTyping(e.target.value));
          }}
          placeholder="Nhắn tin..."
          className="border-none shadow-none flex-1"
          onKeyDown={(e) =>
            e.key === "Enter" && handleSend(e.currentTarget.value)
          }
        />

        <Mic className="cursor-pointer" />
        <Image className="cursor-pointer" />
        <Sticker className="cursor-pointer" />
      </div>
    </div>
  );
}

export default MessageArea;
