import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import CreatePostModal from "../components/CreatePostModal";
import { FaFileAlt, FaComments } from "react-icons/fa";

export default function Dashboard() {
  const [profile, setProfile] = useState({});
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  // ------------------------
  // Fetch Profile
  // ------------------------

  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/profile");
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ------------------------
  // Fetch My Posts
  // ------------------------

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts/my-posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ------------------------
  // Fetch My Comments
  // ------------------------

  const fetchComments = async () => {
    try {
      const res = await API.get("/comments/my-comments");
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ------------------------

  useEffect(() => {
    async function loadData() {
      setLoading(true);

      await Promise.all([
        fetchProfile(),
        fetchPosts(),
        fetchComments(),
      ]);

      setLoading(false);
    }

    loadData();
  }, []);

  // ------------------------

  const deletePost = async (id) => {
    if (!window.confirm("Delete this post?")) return;

    try {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteComment = async (id) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await API.delete(`/comments/${id}`);
      fetchComments();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar onCreatePost={() => setOpenModal(true)} />
        <div className="text-center mt-20 text-xl">
          Loading Dashboard...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar onCreatePost={() => setOpenModal(true)} />

      <CreatePostModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        refreshPosts={fetchPosts}
      />

      <div className="max-w-7xl mx-auto p-8">

        {/* Welcome */}

        <div className="bg-blue-600 rounded-xl text-white p-8 mb-8">

          <h1 className="text-4xl font-bold">
            Welcome back,
            {" "}
            {profile.username}
            👋
          </h1>

          <p className="mt-2 text-lg">
            Manage your blog posts and comments.
          </p>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <div className="bg-white shadow rounded-xl p-6 flex justify-between">

            <div>

              <p className="text-gray-500">
                My Posts
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {posts.length}
              </h2>

            </div>

            <FaFileAlt
              size={45}
              className="text-blue-600"
            />

          </div>

          <div className="bg-white shadow rounded-xl p-6 flex justify-between">

            <div>

              <p className="text-gray-500">
                My Comments
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {comments.length}
              </h2>

            </div>

            <FaComments
              size={45}
              className="text-green-600"
            />

          </div>

        </div>

        {/* Posts */}

        <div className="bg-white rounded-xl shadow p-6 mb-8">

          <h2 className="text-2xl font-bold mb-5">
            My Posts
          </h2>

          {posts.length === 0 ? (
            <p>No posts yet.</p>
          ) : (

            posts.map((post) => (

              <div
                key={post._id}
                className="border rounded-lg p-5 mb-4"
              >

                <h3 className="text-xl font-bold">
                  {post.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {post.content}
                </p>

                <div className="flex gap-3 mt-5">

                  <button
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deletePost(post._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Comments */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-5">
            My Comments
          </h2>

          {comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (

            comments.map((comment) => (

              <div
                key={comment._id}
                className="border rounded-lg p-5 mb-4"
              >

                <p className="font-semibold">

                  {comment.post?.title}

                </p>

                <p className="mt-2">
                  {comment.text}
                </p>

                <button
                  onClick={() =>
                    deleteComment(comment._id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded mt-4"
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>
    </>
  );
}