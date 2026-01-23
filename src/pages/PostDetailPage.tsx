import { useLocation } from "react-router-dom";
import PostDetail from "../components/PostDetail";

function PostDetailPage() {
  const postId = useLocation().pathname.split("/").at(-1);

  return (
    <div className="mt-7 w-200">
      <PostDetail id={`${postId}`} />
    </div>
  );
}

export default PostDetailPage;
