import { Link } from "react-router-dom";

export default function ProfileCard({ profile }) {
  if (!profile) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      {/* Avatar */}
      <div className="flex flex-col items-center">

        <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">
          {profile.username?.charAt(0).toUpperCase()}
        </div>

        <h2 className="text-2xl font-bold mt-4">
          {profile.username}
        </h2>

        <p className="text-gray-500">
          {profile.email}
        </p>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-gray-100 rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-sm">
            Posts
          </h3>

          <p className="text-2xl font-bold">
            {profile.totalPosts}
          </p>
        </div>

        <div className="bg-gray-100 rounded-lg p-4 text-center">
          <h3 className="text-gray-500 text-sm">
            Comments
          </h3>

          <p className="text-2xl font-bold">
            {profile.totalComments}
          </p>
        </div>

      </div>

      {/* Joined Date */}
      <div className="mt-6 text-center">

        <p className="text-gray-600">
          Joined
        </p>

        <p className="font-semibold">
          {new Date(profile.createdAt).toLocaleDateString()}
        </p>

      </div>

      {/* Buttons */}
      <div className="mt-8 flex flex-col gap-3">

        <Link
          to="/my-posts"
          className="bg-blue-600 text-white py-2 rounded-lg text-center hover:bg-blue-700"
        >
          My Posts
        </Link>

        <Link
          to="/my-comments"
          className="bg-green-600 text-white py-2 rounded-lg text-center hover:bg-green-700"
        >
          My Comments
        </Link>

        <Link
          to="/edit-profile"
          className="bg-yellow-500 text-white py-2 rounded-lg text-center hover:bg-yellow-600"
        >
          Edit Profile
        </Link>

      </div>

    </div>
  );
}