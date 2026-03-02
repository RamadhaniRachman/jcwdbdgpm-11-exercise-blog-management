import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { POSTS_API_URL } from "../api";
import type { Post, PostForm } from "../types";

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<PostForm>({
    title: "",
    author: "",
    content: "",
  });
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  // READ (GET Method)
  const fetchPosts = async () => {
    try {
      const response = await fetch(POSTS_API_URL);
      if (!response.ok) throw new Error("Gagal mengambil data");

      const data = await response.json();
      setPosts(data as Post[]);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Title dan Content tidak boleh kosong!");
      return;
    }

    try {
      // Kita ubah data yang dikirim, terutama format publishedDate menjadi Timestamp (getTime)
      const postData = {
        title: form.title,
        author: form.author,
        content: form.content,
        // Konversi Date menjadi angka (timestamp) agar selalu diterima oleh Backendless
        publishedDate:
          editId && form.publishedDate
            ? new Date(form.publishedDate).getTime()
            : new Date().getTime(),
      };

      let response;

      if (editId) {
        // UPDATE (PUT)
        response = await fetch(`${POSTS_API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postData),
        });
      } else {
        // CREATE (POST)
        response = await fetch(POSTS_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postData),
        });
      }

      // --- KODE BARU UNTUK MENCEGAT ERROR DARI BACKENDLESS ---
      if (!response.ok) {
        const errorDetail = await response.json();
        console.error("Gagal dari server Backendless:", errorDetail);
        alert(`Error: ${errorDetail.message}`); // Menampilkan pop-up alasan gagalnya
        return; // Hentikan eksekusi kode di bawahnya
      }
      // --------------------------------------------------------

      // Jika sukses, reset form dan ambil data terbaru
      setForm({ title: "", author: "", content: "" });
      setEditId(null);
      fetchPosts();
      alert("Data berhasil disimpan!");
    } catch (error) {
      console.error("Gagal mengirim request:", error);
    }
  };

  // DELETE (DELETE Method) membutuhkan ID di akhir URL
  const handleDelete = async (objectId: string) => {
    if (window.confirm("Yakin ingin menghapus post ini?")) {
      try {
        await fetch(`${POSTS_API_URL}/${objectId}`, {
          method: "DELETE",
        });
        fetchPosts();
      } catch (error) {
        console.error("Gagal menghapus data:", error);
      }
    }
  };

  const handleEdit = (post: Post) => {
    setForm({
      title: post.title,
      author: post.author,
      content: post.content,
      publishedDate: post.publishedDate as Date,
    });
    setEditId(post.objectId);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editId ? "Edit Post" : "Create New Post"}
        </h2>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <textarea
          placeholder="Content"
          value={form.content}
          rows={4}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editId ? "Update Post" : "Save Post"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ title: "", author: "", content: "" });
            }}
            className="ml-2 text-gray-500 hover:underline"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="bg-white rounded shadow">
        {posts.map((post) => (
          <div
            key={post.objectId}
            className="p-4 border-b flex justify-between items-center"
          >
            <div>
              <h3 className="font-bold">{post.title}</h3>
              <p className="text-sm text-gray-500">
                By {post.author || "Unknown"}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(post)}
                className="text-yellow-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(post.objectId)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
