import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const API_BASE = "http://127.0.0.1:8000/api";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80";

export default function BlogDetailPage({ slug }) {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // First try to fetch by slug
        let response = await fetch(`${API_BASE}/blogs/slug/${slug}`, {
          headers: { Accept: "application/json" },
        });

        // Fallback: try by ID if slug might be numeric ID
        if (!response.ok) {
          response = await fetch(`${API_BASE}/blogs/${slug}`, {
            headers: { Accept: "application/json" },
          });
        }

        if (!response.ok) {
          throw new Error(`Article not found (Server returned ${response.status})`);
        }

        const data = await response.json();
        setBlog(data.data || data);
      } catch (err) {
        setError(err.message || "Failed to load blog article details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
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
        <Footer />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <main style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "120px 1.5rem" }}>
          <div style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "40px 24px",
            textAlign: "center",
            maxWidth: "500px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
          }}>
            <span style={{ fontSize: "40px" }}>📝</span>
            <h3 style={{ color: "#0f172a", margin: "16px 0 8px" }}>Article Not Found</h3>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 20px" }}>
              {error || "The article you are trying to view is currently unavailable."}
            </p>
            <a
              href="/blog"
              style={{
                display: "inline-block",
                background: "#0ea5e9",
                color: "#fff",
                textDecoration: "none",
                fontWeight: "600",
                padding: "10px 24px",
                borderRadius: "8px"
              }}
            >
              Back to Blogs Feed
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const blogTitle = blog.title || "Travel Journal";
  const imgSrc = blog.image || FALLBACK_IMAGE;

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 1.5rem 80px", maxWidth: "900px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        
        {/* Breadcrumbs */}
        <div style={{ marginBottom: "20px", fontSize: "14px", color: "#64748b", fontFamily: "'Segoe UI', sans-serif" }}>
          <a href="/blog" style={{ color: "#0ea5e9", textDecoration: "none" }}>Blog</a>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: "#94a3b8" }}>{blogTitle}</span>
        </div>

        {/* Category & Date */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap", fontFamily: "'Segoe UI', sans-serif" }}>
          {blog.category && (
            <span style={{
              background: "#e0f2fe",
              color: "#0284c7",
              fontSize: "12px",
              fontWeight: "700",
              padding: "4px 12px",
              borderRadius: "20px",
              textTransform: "uppercase"
            }}>
              {blog.category}
            </span>
          )}
          <span style={{ color: "#94a3b8", fontSize: "14px" }}>
            Published by <b>{blog.author || "SG Holidays"}</b> on {new Date(blog.created_at || 1780000000000).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3rem)",
          fontWeight: "800",
          color: "#0f172a",
          lineHeight: 1.25,
          margin: "0 0 24px",
          fontFamily: "'Segoe UI', sans-serif",
          letterSpacing: "-0.02em"
        }}>
          {blogTitle}
        </h1>

        {/* Large Banner Image */}
        <div style={{ borderRadius: "20px", overflow: "hidden", height: "clamp(250px, 45vw, 480px)", marginBottom: "40px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.05)" }}>
          <img
            src={imgSrc}
            alt={blogTitle}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Rich Text Body */}
        <div style={{
          color: "#334155",
          fontSize: "17px",
          lineHeight: "1.8",
          fontFamily: "'Segoe UI', sans-serif",
          boxSizing: "border-box"
        }}>
          {blog.content ? (
            // Render paragraphs nicely
            blog.content.split("\n\n").map((para, idx) => (
              <p key={idx} style={{ marginBottom: "24px" }}>
                {para}
              </p>
            ))
          ) : (
            <p>This article contains rich information about local tour planning, booking activities, and custom luxury stays. Please check back soon for live descriptions.</p>
          )}
        </div>

        {/* Quote / Highlight Banner */}
        <div style={{
          background: "#f0f9ff",
          borderLeft: "4px solid #0ea5e9",
          borderRadius: "0 12px 12px 0",
          padding: "20px 24px",
          margin: "40px 0",
          fontStyle: "italic",
          color: "#0369a1",
          fontSize: "16px"
        }}>
          "Travel is the only thing you buy that makes you richer. Connect with our travel managers at SG Holidays & Resorts to customize your package today!"
        </div>

        {/* Back Button & CTA */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #e2e8f0",
          paddingTop: "24px",
          marginTop: "48px",
          flexWrap: "wrap",
          gap: "16px",
          fontFamily: "'Segoe UI', sans-serif"
        }}>
          <a
            href="/blog"
            style={{
              textDecoration: "none",
              color: "#475569",
              fontWeight: "600",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            ← Back to Articles Feed
          </a>

          <a
            href="/enquiry"
            style={{
              background: "#0ea5e9",
              color: "#fff",
              textDecoration: "none",
              fontWeight: "700",
              padding: "10px 24px",
              borderRadius: "8px",
              fontSize: "14px"
            }}
          >
            Plan My Trip Now
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
