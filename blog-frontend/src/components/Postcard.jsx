import { Link } from "react-router-dom";
import API from "../api/axios";

export default function PostCard({ post, fetchPosts }) {

  const deletePost = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/posts/${post._id}`);

      fetchPosts();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-5">

      <h2 className="text-2xl font-bold">
        {post.title}
      </h2>

      <p className="text-gray-600 mt-3">
        {post.content.substring(0, 150)}...
      </p>

      <div className="mt-5 flex gap-4">

        <Link
          to={`/posts/${post._id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Read
        </Link>

        <Link
          to={`/posts/edit/${post._id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={deletePost}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}