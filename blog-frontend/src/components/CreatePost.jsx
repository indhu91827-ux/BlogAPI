import { useState } from "react";
import API from "../api/axios";

export default function CreatePost({ fetchPosts }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!title || !content) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await API.post("/posts", {
        title,
        content,
      });

      setMessage("Post created successfully!");

      setTitle("");
      setContent("");

      // Refresh dashboard posts
      fetchPosts();

    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Failed to create post"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-8">

      <h2 className="text-2xl font-bold mb-4">
        Create New Post
      </h2>

      {message && (
        <p className="text-blue-600 mb-3">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Post Title"
          className="w-full border rounded-lg p-3 mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="6"
          placeholder="Write your content..."
          className="w-full border rounded-lg p-3 mb-4"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Post"}
        </button>

      </form>

    </div>
  );
}