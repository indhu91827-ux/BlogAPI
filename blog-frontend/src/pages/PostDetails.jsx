import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../api/axios";

import Navbar from "../components/Navbar";
import CommentForm from "../components/CommentForm";

export default function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);

      setPost(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  if (!post) {
    return (
      <h2 className="text-center mt-10">
        Loading...
      </h2>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8 p-6">

        <h1 className="text-4xl font-bold">
          {post.title}
        </h1>

        <p className="text-gray-500 mt-2">
          By {post.author?.username}
        </p>

        <hr className="my-5" />

        <p className="leading-8">
          {post.content}
        </p>

        <h2 className="text-2xl font-bold mt-10">
          Comments
        </h2>

        {post.comments?.length === 0 && (
          <p>No comments yet.</p>
        )}

        {post.comments?.map((comment) => (
          <div
            key={comment._id}
            className="border rounded p-4 mt-4"
          >
            <p>{comment.content}</p>

            <small className="text-gray-500">
              {comment.user?.username}
            </small>
          </div>
        ))}

        <CommentForm
          postId={id}
          fetchPost={fetchPost}
        />

      </div>
    </>
  );
}