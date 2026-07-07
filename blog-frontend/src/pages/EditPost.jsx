import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

export default function EditPost() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  useEffect(() => {

    const loadPost = async () => {

      const res = await API.get(`/posts/${id}`);

      setTitle(res.data.title);

      setContent(res.data.content);

    };

    loadPost();

  }, []);

  const updatePost = async (e) => {

    e.preventDefault();

    await API.put(`/posts/${id}`, {

      title,

      content,

    });

    navigate("/dashboard");

  };

  return (

    <div className="max-w-3xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-5">

        Edit Post

      </h1>

      <form onSubmit={updatePost}>

        <input

          className="w-full border p-3 mb-4"

          value={title}

          onChange={(e)=>setTitle(e.target.value)}

        />

        <textarea

          rows="8"

          className="w-full border p-3 mb-4"

          value={content}

          onChange={(e)=>setContent(e.target.value)}

        />

        <button

          className="bg-green-600 text-white px-6 py-3 rounded"

        >

          Update

        </button>

      </form>

    </div>

  );

}