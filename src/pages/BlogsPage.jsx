import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const API_BASE = "http://127.0.0.1:8000/api";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Try public published blogs endpoint first, fallback to standard blogs
        let response = await fetch(`${API_BASE}/blogs/published`, {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          response = await fetch(`${API_BASE}/blogs`, {
            headers: { Accept: "application/json" },
          });
        }

        if (!response.ok) {
          throw new Error(`Server returned error code: ${response.status}`);
        }

        const data = await response.json();
        setBlogs(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        setError(err.message || "Failed to load blogs.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 1.5rem 80px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "50px", fontFamily: "'Segoe UI', sans-serif" }}>
          <span style={{
            background: "#fef3c7",
            color: "#b45309",
            fontSize: "12px",
            fontWeight: "700",
            padding: "4px 14px",
            borderRadius: "20px",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            Travel Journals
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: "800", color: "#0f172a", margin: "12px 0 8px" }}>
            The SG Holidays Blog
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxW: "600px", margin: "0 auto", lineHeight: "1.6" }}>
            Explore tourist guides, dynamic travel stories, hidden spot discoveries, and packing tips from our experts.
          </p>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "300px" }}>
            <div style={{
              width: "48px",
              height: "48px",
              border: "5px solid #0ea5e9",
              borderBottomColor: "transparent",
              borderRadius: "50%",
              animation: "spin 1s linear infinite"
            }} />
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* Error Alert */}
        {!loading && error && (
          <div style={{
            background: "#fef2f2",
            border: "1px solid #fee2e2",
            borderRadius: "16px",
            padding: "24px",
            textAlign: "center",
            maxWidth: "500px",
            margin: "40px auto"
          }}>
            <span style={{ fontSize: "40px" }}>⚠️</span>
            <h3 style={{ color: "#991b1b", margin: "12px 0 6px" }}>Failed to Connect</h3>
            <p style={{ color: "#7f1d1d", fontSize: "14px", margin: "0 0 16px" }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 20px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && blogs.length === 0 && (
          <div style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "48px 24px",
            textAlign: "center",
            maxWidth: "400px",
            margin: "40px auto"
          }}>
            <span style={{ fontSize: "48px" }}>📝</span>
            <h3 style={{ color: "#1e293b", margin: "16px 0 8px" }}>No Articles Published</h3>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 20px" }}>
              We'll be releasing our handcrafted articles very soon!
            </p>
          </div>
        )}

        {/* Grid Listing */}
        {!loading && !error && blogs.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "30px",
            fontFamily: "'Segoe UI', sans-serif"
          }}>
            {blogs.map((blog) => {
              const summary = blog.content
                ? blog.content.replace(/<[^>]*>/g, "").slice(0, 140).trim() + "..."
                : "Explore rich guides and local travel plans.";
              return (
                <article
                  key={blog.id}
                  style={{
                    background: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.01)",
                    transition: "transform 0.25s, box-shadow 0.25s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.01)";
                  }}
                >
                  <a href={`/blog/${blog.slug || blog.id}`} style={{ position: "relative", height: "200px", overflow: "hidden", display: "block" }}>
                    <img
                      src={blog.image || FALLBACK_IMAGE}
                      alt={blog.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {blog.category && (
                      <span style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: "#0ea5e9",
                        color: "#fff",
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "3px 10px",
                        borderRadius: "20px"
                      }}>
                        {blog.category}
                      </span>
                    )}
                  </a>

                  <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                    <h3 style={{ margin: 0, fontSize: "17px", fontWeight: "700", lineHeight: 1.3 }}>
                      <a href={`/blog/${blog.slug || blog.id}`} style={{ textDecoration: "none", color: "#0f172a" }}>
                        {blog.title}
                      </a>
                    </h3>
                    <p style={{ margin: 0, color: "#64748b", fontSize: "14px", lineHeight: 1.6, flex: 1 }}>
                      {summary}
                    </p>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderTop: "1px solid #f1f5f9",
                      paddingTop: "12px",
                      marginTop: "4px"
                    }}>
                      <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "600" }}>
                        By {blog.author || "SG Holidays"}
                      </span>
                      <a
                        href={`/blog/${blog.slug || blog.id}`}
                        style={{
                          fontSize: "13px",
                          fontWeight: "700",
                          color: "#0ea5e9",
                          textDecoration: "none"
                        }}
                      >
                        Read Post →
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
