import { useState, useEffect } from "react";
import PackageCard from "../shared/PackageCard";
import "./FeaturedPackages.css";

const API_BASE = "http://127.0.0.1:8000/api";

export default function FeaturedPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPackages = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `${API_BASE}/packages?featured=1&limit=6`,
          {
            signal: controller.signal,
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        setPackages(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load packages.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();

    return () => controller.abort();
  }, []);

  return (
    <section className="featured-packages">

      {/* Header */}
      <div className="featured-header">

        <span className="featured-badge">
          Handpicked For You
        </span>

        <h2 className="featured-title">
          Featured Packages
        </h2>

        <p className="featured-description">
          Curated holiday packages designed for every kind of traveller
        </p>

      </div>

      {/* Loading */}
      {loading && (
        <div className="packages-grid">
          {[1, 2, 3].map((n) => (
            <SkeletonCard key={n} />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="error-box">

          <div className="error-icon">⚠️</div>

          <p className="error-text">
            {error}
          </p>

          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>

        </div>
      )}

      {/* Empty */}
      {!loading && !error && packages.length === 0 && (
        <div className="empty-box">
          <p>No featured packages available right now.</p>
        </div>
      )}

      {/* Packages */}
      {!loading && !error && packages.length > 0 && (
        <div className="packages-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2rem",
          justifyItems: "center"
        }}>
          {packages.map((pkg) => (
            <div key={pkg.id} style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "100%", maxWidth: "350px" }}>
              <PackageCard pkg={pkg} />
            </div>
          ))}
        </div>
      )}

      {/* View All */}
      {!loading && !error && packages.length > 0 && (
        <div className="view-all-wrapper">

          <a href="/packages" className="view-all-btn">
            View All Packages →
          </a>

        </div>
      )}

    </section>
  );
}

function SkeletonCard() {
  return (
    <div className="skeleton-card">

      <div className="skeleton-image" />

      <div className="skeleton-content">

        {[80, 60, 40].map((w, i) => (
          <div
            key={i}
            className="skeleton-line"
            style={{ width: `${w}%` }}
          />
        ))}

      </div>

    </div>
  );
}

