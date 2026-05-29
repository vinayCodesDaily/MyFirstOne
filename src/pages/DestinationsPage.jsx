import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import DestinationCard from "../components/shared/DestinationCard";

const API_BASE = "http://127.0.0.1:8000/api";
const FILTERS = ["All", "Beach", "Hill Station", "Heritage", "Adventure", "Wildlife"];

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE}/destinations`, {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Server returned error code: ${response.status}`);
        }

        const data = await response.json();
        const list = Array.isArray(data) ? data : data.data ?? [];
        setDestinations(list);
        setFiltered(list);
      } catch (err) {
        setError(err.message || "Failed to load destinations.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    if (filter === "All") {
      setFiltered(destinations);
    } else {
      setFiltered(
        destinations.filter(
          (d) => (d.category || "").toLowerCase() === filter.toLowerCase()
        )
      );
    }
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 1.5rem 80px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px", fontFamily: "'Segoe UI', sans-serif" }}>
          <span style={{
            background: "#dcfce7",
            color: "#166534",
            fontSize: "12px",
            fontWeight: "700",
            padding: "4px 14px",
            borderRadius: "20px",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            Wanderlust
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: "800", color: "#0f172a", margin: "12px 0 8px" }}>
            Popular Tourism Destinations
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxW: "600px", margin: "0 auto 30px", lineHeight: "1.6" }}>
            From golden sand beaches to misty mountain tops, find local details and custom travel routes.
          </p>

          {/* Dynamic Filters */}
          {!loading && !error && destinations.length > 0 && (
            <div style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "10px",
              margin: "20px 0"
            }}>
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => handleFilter(f)}
                  style={{
                    background: activeFilter === f ? "#0ea5e9" : "#fff",
                    color: activeFilter === f ? "#fff" : "#475569",
                    border: activeFilter === f ? "1px solid #0ea5e9" : "1px solid #cbd5e1",
                    borderRadius: "20px",
                    padding: "6px 18px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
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
        {!loading && !error && filtered.length === 0 && (
          <div style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "48px 24px",
            textAlign: "center",
            maxWidth: "400px",
            margin: "40px auto"
          }}>
            <span style={{ fontSize: "48px" }}>🗺️</span>
            <h3 style={{ color: "#1e293b", margin: "16px 0 8px" }}>No Destinations</h3>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 20px" }}>
              We couldn't find any destinations registered under "{activeFilter}" right now.
            </p>
          </div>
        )}

        {/* Grid Listing */}
        {!loading && !error && filtered.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
            paddingTop: "20px"
          }}>
            {filtered.map((dest) => (
              <DestinationCard key={dest.id} dest={dest} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
