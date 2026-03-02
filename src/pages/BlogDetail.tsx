// src/pages/BlogDetail.tsx
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { POSTS_API_URL } from "../api";
import type { Post } from "../types";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchSinglePost = async () => {
      if (!id) return;
      try {
        // Melakukan HTTP GET Request ke spesifik ID
        const response = await fetch(`${POSTS_API_URL}/${id}`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data post");
        }

        const data = await response.json();
        setPost(data as Post);
      } catch (error) {
        console.error("Post tidak ditemukan", error);
      }
    };

    fetchSinglePost();
  }, [id]);

  if (!post) return <p className="text-center mt-10">Loading...</p>;

  // Backendless seringkali mengembalikan date berupa timestamp (number), kita pastikan jadi Date object
  const dateObj = new Date(post.publishedDate);

  return (
    <div className="bg-white p-8 rounded shadow">
      <Link
        to="/feeds"
        className="text-blue-600 mb-6 inline-block hover:underline"
      >
        &larr; Back to Feeds
      </Link>
      <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-500 mb-6">
        By <span className="font-semibold">{post.author || "Unknown"}</span> |
        Published: {dateObj.toLocaleDateString()}
      </p>

      <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </div>
    </div>
  );
}
