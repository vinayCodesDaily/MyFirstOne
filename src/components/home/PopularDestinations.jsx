import { useState, useEffect } from "react";
import DestinationCard from "../shared/DestinationCard";
import "./PopularDestinations.css";

const API_BASE = "http://127.0.0.1:8000/api";
const FILTERS = ["All", "Beach", "Hill Station", "Heritage", "Adventure", "Wildlife"];

export default function PopularDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE}/destinations?limit=8`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const data = await response.json();
        const list = Array.isArray(data) ? data : data.data ?? [];

        setDestinations(list);
        setFiltered(list);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load destinations.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
    return () => controller.abort();
  }, []);

  const handleFilter = (filter) => {
    setActiveFilter(filter);

    if (filter === "All") {
      setFiltered(destinations);
    } else {
      setFiltered(
        destinations.filter(
          (d) => d.category?.toLowerCase() === filter.toLowerCase()
        )
      );
    }
  };

  return (
    <section className="dest-section">
      <div className="container">

        <Header />

        {/* Filters */}
        {!loading && !error && destinations.length > 0 && (
          <div className="filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => handleFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid">
            {[1,2,3,4,5,6,7,8].map((n) => (
              <SkeletonTile key={n} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="error-box">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty">
            No destinations found for <b>{activeFilter}</b>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid">
            {filtered.map((dest, index) => (
              <DestinationCard
                key={dest.id}
                dest={dest}
                featured={index === 0}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

/* ---------- HEADER ---------- */
function Header() {
  return (
    <div className="header">
      <span className="badge">Explore India</span>
      <h2>Popular Destinations</h2>
      <p>From golden beaches to misty mountains — find your perfect escape</p>
    </div>
  );
}

/* ---------- SKELETON ---------- */
function SkeletonTile() {
  return <div className="skeleton" />;
}