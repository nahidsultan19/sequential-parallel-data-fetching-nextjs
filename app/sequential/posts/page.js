import getPosts from "@/api/getPosts";
import Link from "next/link";

const PostsPage = async () => {
  const posts = await getPosts();
  return (
    <div className="p-6">
      <h2 className="text-slate-800">All Posts</h2>
      <div className="mt-6">
        <url className="text-slate-800">
          {posts?.length > 0 ? (
            posts.map((post) => (
              <li className="mb-5" key={post.id}>
                <Link
                  href={`/sequential/posts/${post.id}`}
                  className="text-blue-500"
                >
                  {post.id} - {post.title}
                </Link>
              </li>
            ))
          ) : (
            <p>No posts found</p>
          )}
        </url>
      </div>
    </div>
  );
};

export default PostsPage;
