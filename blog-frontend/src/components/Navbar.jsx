import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaPlus,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Navbar({ onCreatePost }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const username = localStorage.getItem("username") || "User";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          BlogAPI
        </h1>

        {/* Menu */}
        <div className="flex items-center gap-6">

          <Link
            to="/dashboard"
            className="flex items-center gap-2 hover:text-gray-200"
          >
            <FaHome />
            Dashboard
          </Link>

          <button
            onClick={onCreatePost}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100"
          >
            <FaPlus />
            Create Post
          </button>

          {/* Profile */}
          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2"
            >
              <FaUserCircle size={28} />
              {username}
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg text-black">

                <Link
                  to="/profile"
                  className="block px-4 py-3 hover:bg-gray-100"
                >
                  My Profile
                </Link>

                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-3 hover:bg-gray-100 flex items-center gap-2"
                >
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
}