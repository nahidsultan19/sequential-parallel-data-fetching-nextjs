const Comments = async ({ commentsPromise }) => {
  const comments = await commentsPromise;
  return (
    <ul className="text-slate-800">
      {comments?.map((comment) => (
        <li key={comment.id} className="mb-3">
          {comment.id} . {comment.body}
        </li>
      ))}
    </ul>
  );
};

export default Comments;
