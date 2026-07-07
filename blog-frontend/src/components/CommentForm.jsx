import { useState } from "react";
import API from "../api/axios";

export default function CommentForm({ postId, fetchPost }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    try {
      await API.post("/comments", {
        post: postId,
        text:
        content,
      });

      setContent("");

      fetchPost();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8"
    >
      <textarea
        rows="4"
        placeholder="Write a comment..."
        className="w-full border rounded-lg p-3"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <button
        className="mt-3 bg-blue-600 text-white px-5 py-2 rounded"
      >
        Add Comment
      </button>
    </form>
  );
}