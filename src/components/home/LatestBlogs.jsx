import { useState, useEffect } from "react";
import "./LatestBlogs.css";

// ─── change this to your actual PHP backend URL ───────────────────────────
const API_BASE = "http://127.0.0.1:8000/api";
// ─────────────────────────────────────────────────────────────────────────

export default function LatestBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `${API_BASE}/blogs?limit=3&sort=latest`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const data = await response.json();
        setBlogs(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load blog posts.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
    return () => controller.abort();
  }, []);

  return (
    <section className="blogs-section">
      <div className="container">
        <Header />

        {loading && (
          <div className="grid">
            {[1, 2, 3].map((n) => (
              <SkeletonBlogCard key={n} />
            ))}
          </div>
        )}

        {!loading && error && <ErrorBox error={error} />}

        {!loading && !error && blogs.length === 0 && (
          <EmptyState />
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="grid">
            {blogs.map((blog, index) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                index={index}
                featured={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function Header() {
  return (
    <div className="blogs-header">
      <div>
        <span className="badge">Travel Tips & Stories</span>
        <h2>From Our Blog</h2>
        <p>Tips, stories, and guides to inspire your next journey</p>
      </div>

      <a className="view-btn" href="/blog">
        View All Posts →
      </a>
    </div>
  );
}

function ErrorBox({ error }) {
  return (
    <div className="error-box">
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Try Again</button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty">No blog posts published yet.</div>
  );
}

/* ---------------- BLOG CARD ---------------- */

function BlogCard({ blog, index, featured }) {
  const {
    id,
    title = "Blog Post",
    slug,
    image,
    excerpt,
    content = "",
    category,
    author,
  } = blog;

  const href = `/blog/${slug || id}`;
  const summary =
    excerpt ||
    content.slice(0, 140).trim() +
      (content.length > 140 ? "…" : "");

  return (
    <article
      className={`blog-card ${featured ? "featured" : ""}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <a href={href} className="thumb">
        <img 
          src={image && image.startsWith('http') ? image : `${API_BASE}/${image || 'placeholder.jpg'}`} 
          alt={title} 
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
        />
        {category && <span className="category">{category}</span>}
      </a>

      <div className="body">
        <h3>
          <a href={href}>{title}</a>
        </h3>

        <p className="excerpt">{summary}</p>

        <div className="footer">
          <div className="author">
            <span>{author || "SG Holidays"}</span>
          </div>

          <a className="read-more" href={href}>
            Read more →
          </a>
        </div>
      </div>
    </article>
  );
}

/* ---------------- SKELETON ---------------- */

function SkeletonBlogCard() {
  return <div className="skeleton-card" />;
}