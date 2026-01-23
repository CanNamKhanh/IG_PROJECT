import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { fetchUserFriendSuggested } from "@/middlewares/friendSuggestedMiddleware";
import type { AppDispatch, RootState } from "@/stores/store";
import { User } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function FriendSuggestedPage() {
  const dispatch = useDispatch<AppDispatch>();
  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) return;
  useEffect(() => {
    dispatch(
      fetchUserFriendSuggested({
        limitNum: "999",
        accessToken: accessToken,
      }),
    );
  }, [dispatch]);

  const friendSuggested = useSelector((state: RootState) => {
    console.log(state.friendSuggested);
    return state.friendSuggested;
  });
  return (
    <div className="h-screen overflow-y-scroll w-full px-90">
      <h1 className="font-bold my-5">Gợi ý</h1>
      <div className="flex flex-col gap-5">
        {friendSuggested?.info?.data.map((item: any, index: string) => (
          <div className="flex items-center justify-between" key={index}>
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 rounded-full overflow-hidden">
                <AvatarImage
                  src={`${import.meta.env.VITE_BASE_URL}${item.profilePicture}`}
                  className="object-cover"
                />
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-medium">{item.username}</span>
                <span className="text-gray-500">{item.fullName}</span>
              </div>
            </div>
            <Button className="text-white bg-blue-700 font-medium hover:bg-blue-800 cursor-pointer text-[12px] justify-between">
              Theo dõi
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FriendSuggestedPage;
