import Footer from "@/components/Footer";
import PostDetail from "@/components/PostDetail";
import {
  Dialog,
  DialogTitle,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { fetchExplorePosts } from "@/middlewares/postsMiddleware";
import type { AppDispatch, RootState } from "@/stores/store";
import { Heart, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function ExplorePage() {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(fetchExplorePosts());
  }, [dispatch]);
  const explorePosts = useSelector((state: RootState) => {
    console.log(state.posts);
    return state.posts;
  });

  if (explorePosts.loadingExplore)
    return (
      <>
        <Spinner className="scale-200 mt-80" />
      </>
    );
  return (
    <div className="absolute left-[16%] overflow-y-scroll h-screen px-35 py-5 overflow-x-hidden">
      <div className="columns-3 gap-3">
        {explorePosts?.explore?.data?.posts.map((item: any) => (
          <Dialog key={item._id}>
            <DialogTrigger>
              <div className="break-inside-avoid">
                <div className="ts-post-pic w-80 flex items-center my-3 cursor-pointer relative">
                  <div className="ts-overlay absolute w-full h-full bg-black opacity-0 hover:opacity-70 flex justify-center gap-10">
                    <div className="flex items-center gap-1">
                      <Heart fill="white" />
                      <span className="text-white font-bold">{item.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle fill="white" />
                      <span className="text-white font-bold">
                        {item.comments}
                      </span>
                    </div>
                  </div>
                  {item.image ? (
                    <img
                      className="w-full"
                      src={`${import.meta.env.VITE_BASE_URL}${item.image}`}
                      alt=""
                    />
                  ) : (
                    <iframe
                      className="w-full"
                      src={`${import.meta.env.VITE_BASE_URL}${item.video}`}
                    />
                  )}
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="w-250 rounded-[5px] p-0 [&>button]:hidden">
              <DialogTitle></DialogTitle>
              <DialogContent className="w-250 rounded-[5px] p-0 [&>button]:hidden">
                <PostDetail id={item._id} />
              </DialogContent>
            </DialogContent>
          </Dialog>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default ExplorePage;
