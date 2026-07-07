import { useState } from "react";
import API from "../api/axios";

export default function CreatePostModal({
  isOpen,
  onClose,
  refreshPosts,
}) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await API.post("/posts", formData);

      alert("Post created successfully");

      setFormData({
        title: "",
        content: "",
      });

      refreshPosts();

      onClose();

    } catch (err) {
      console.log(err);
      alert("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-full max-w-2xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Create New Post
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Post Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mb-5"
          />

          <textarea
            rows="8"
            name="content"
            placeholder="Write your post..."
            value={formData.content}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mb-6"
          />

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              {loading
                ? "Publishing..."
                : "Publish"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}