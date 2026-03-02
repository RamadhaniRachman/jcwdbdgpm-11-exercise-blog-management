// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import BlogFeeds from "./pages/BlogFeeds";
import BlogDetail from "./pages/BlogDetail";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <nav className="bg-white shadow p-4 mb-8 flex gap-4">
          <Link
            to="/feeds"
            className="font-bold text-blue-600 hover:text-blue-800"
          >
            Blog Feeds
          </Link>
          <Link
            to="/admin/dashboard"
            className="font-bold text-blue-600 hover:text-blue-800"
          >
            Admin Dashboard
          </Link>
        </nav>

        <main className="container mx-auto px-4 max-w-4xl">
          <Routes>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/feeds" element={<BlogFeeds />} />
            <Route path="/feeds/:id" element={<BlogDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
