import getPost from "@/api/getPost";
import getPostComments from "@/api/getPostsComments";

const SinglePost = async ({ params: { postId } }) => {
  const post = await getPost(postId);
  const comments = await getPostComments(postId);
  console.log("Post", post);
  return (
    <div className="p-8">
      <h2 className="text-slate-800">{post.title}</h2>
      <p className="mt-8">{post.body}</p>
      <div className="mt-8 border-t border-slate-500 p-4">
        <h2 className="text-slate-800">Comments</h2>
        <div className="mt-6">
          <ul className="text-slate-800">
            {comments?.map((comment) => (
              <li key={comment.id} className="mb-3">
                {comment.id} . {comment.body}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
