// src/pages/BlogFeeds.tsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// Ganti import Backendless dengan POSTS_API_URL
import { POSTS_API_URL } from "../api";
import type { Post } from "../types";

export default function BlogFeeds() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Melakukan HTTP GET Request ke endpoint tabel Posts
        const response = await fetch(POSTS_API_URL);

        if (!response.ok) {
          throw new Error("Gagal mengambil data posts");
        }

        // Parsing hasil response ke format JSON
        const data = await response.json();
        setPosts(data as Post[]);
      } catch (error) {
        console.error("Gagal memuat feeds", error);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest Blog Posts</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.objectId} className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">{post.title}</h2>
            <p className="text-sm text-gray-500 mb-4">
              By {post.author || "Unknown"}
            </p>
            <p className="text-gray-700 mb-4">
              {post.content ? post.content.substring(0, 100) + "..." : ""}
            </p>
            <Link
              to={`/feeds/${post.objectId}`}
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
