import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/profile");
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto mt-10 text-center text-lg">
          Loading profile...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
<div className="max-w-md mx-auto mt-10">
    <ProfileCard profile={profile} />
</div>
      <div className="max-w-4xl mx-auto mt-10">
        <div className="bg-white rounded-xl shadow-lg p-8">

          <div className="flex items-center gap-6">

            <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">
              {profile.username.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                {profile.username}
              </h1>

              <p className="text-gray-600">
                {profile.email}
              </p>
            </div>

          </div>

          <hr className="my-8" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-gray-100 rounded-lg p-5 text-center">
              <h2 className="text-gray-500">Posts</h2>
              <p className="text-3xl font-bold mt-2">
                {profile.totalPosts}
              </p>
            </div>

            <div className="bg-gray-100 rounded-lg p-5 text-center">
              <h2 className="text-gray-500">Comments</h2>
              <p className="text-3xl font-bold mt-2">
                {profile.totalComments}
              </p>
            </div>

            <div className="bg-gray-100 rounded-lg p-5 text-center">
              <h2 className="text-gray-500">Joined</h2>
              <p className="text-lg font-semibold mt-2">
                {new Date(profile.createdAt).toLocaleDateString()}
              </p>
            </div>

          </div>

          <div className="mt-8">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Edit Profile
            </button>
          </div>

        </div>
      </div>
    </>
  );
}