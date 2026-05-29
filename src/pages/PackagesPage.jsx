import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PackageCard from "../components/shared/PackageCard";

const API_BASE = "http://127.0.0.1:8000/api";

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("search") || "";
  });

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE}/packages`, {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Server returned ${response.status} error.`);
        }

        const data = await response.json();
        setPackages(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        setError(err.message || "Could not retrieve packages from backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  // Filter packages based on search query
  const filteredPackages = packages.filter((pkg) => {
    const query = searchQuery.toLowerCase();
    const title = (pkg.title || pkg.name || "").toLowerCase();
    const dest = (pkg.destination || "").toLowerCase();
    const desc = (pkg.description || "").toLowerCase();
    return title.includes(query) || dest.includes(query) || desc.includes(query);
  });

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 1.5rem 80px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        
        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span style={{
            background: "#e0f2fe",
            color: "#0284c7",
            fontSize: "12px",
            fontWeight: "700",
            padding: "4px 14px",
            borderRadius: "20px",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            Holiday Deals
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: "800", color: "#0f172a", margin: "12px 0 8px" }}>
            Explore Our Tour Packages
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxW: "600px", margin: "0 auto 30px", lineHeight: "1.6" }}>
            Find dynamic itineraries, luxury stays, and budget-friendly trips customized just for you.
          </p>

          {/* Search bar inside page */}
          <div style={{ display: "flex", justifyContent: "center", width: "100%", maxWidth: "600px", margin: "0 auto" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "6px 14px",
              width: "100%",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
            }}>
              <span style={{ fontSize: "18px", marginRight: "10px" }}>🔍</span>
              <input
                type="text"
                placeholder="Search packages, destinations, or descriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: "none",
                  outline: "none",
                  width: "100%",
                  fontSize: "15px",
                  color: "#334155",
                  background: "transparent"
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{ border: "none", background: "none", cursor: "pointer", fontSize: "16px", color: "#94a3b8" }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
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

        {/* No Results Empty State */}
        {!loading && !error && filteredPackages.length === 0 && (
          <div style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "48px 24px",
            textAlign: "center",
            maxWidth: "400px",
            margin: "40px auto"
          }}>
            <span style={{ fontSize: "48px" }}>🏝️</span>
            <h3 style={{ color: "#1e293b", margin: "16px 0 8px" }}>No Packages Found</h3>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 20px" }}>
              We couldn't find any packages matching "{searchQuery}".
            </p>
            <button
              onClick={() => setSearchQuery("")}
              style={{
                background: "#0ea5e9",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 20px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Grid Listing */}
        {!loading && !error && filteredPackages.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "30px",
            paddingTop: "20px"
          }}>
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
