import getPost from "@/api/getPost";
import getPostComments from "@/api/getPostsComments";
import Comments from "@/app/components/Comments";
import { Suspense } from "react";

const SinglePost = async ({ params: { postId } }) => {
  const postPromise = await getPost(postId);
  const commentsPromise = await getPostComments(postId);

  const post = await postPromise;

  return (
    <div className="p-8">
      <h2 className="text-slate-800">{post.title}</h2>
      <p className="mt-8">{post.body}</p>
      <div className="mt-8 border-t border-slate-500 p-4">
        <h2 className="text-slate-800">Comments</h2>
        <div className="mt-6">
          <Suspense
            fallback={<div className="loading">Loading comments...</div>}
          >
            <Comments commentsPromise={commentsPromise} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
