import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const API_BASE = "http://127.0.0.1:8000/api";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80";

export default function PackageDetailPage({ packageId }) {
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Enquiry form fields
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE}/packages/${packageId}`, {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Package could not be loaded. Server returned ${response.status}`);
        }

        const data = await response.json();
        setPkg(data.data || data);
      } catch (err) {
        setError(err.message || "Failed to load package details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [packageId]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(null);

    const payload = {
      name: formName,
      email: formEmail,
      phone: formPhone,
      destination: pkg?.destination || "General Enquiry",
      travel_date: formDate,
      message: formMsg || `Interested in package: ${pkg?.title || pkg?.name}`,
    };

    try {
      const response = await fetch(`${API_BASE}/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.message || "Something went wrong while submitting.");
      }

      setSubmitSuccess(true);
      setFormName("");
      setFormEmail("");
      setFormPhone("");
      setFormDate("");
      setFormMsg("");
    } catch (err) {
      setSubmitError(err.message || "Could not connect to server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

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

  if (error || !pkg) {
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
            <span style={{ fontSize: "40px" }}>🏝️</span>
            <h3 style={{ color: "#0f172a", margin: "16px 0 8px" }}>Package Not Found</h3>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 20px" }}>
              {error || "The package details are unavailable at this moment."}
            </p>
            <a
              href="/packages"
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
              Back to Packages
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const pkgTitle = pkg.title || pkg.name || "Tour Package Detail";
  const imgSrc = pkg.image || FALLBACK_IMAGE;

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "80px 0 0" }}>
        
        {/* Full-width Banner */}
        <div style={{ position: "relative", height: "450px", overflow: "hidden" }}>
          <img
            src={imgSrc}
            alt={pkgTitle}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.2) 100%)"
          }} />

          {/* Banner content */}
          <div style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "1200px",
            padding: "0 1.5rem",
            boxSizing: "border-box",
            color: "#fff",
            fontFamily: "'Segoe UI', sans-serif"
          }}>
            <span style={{
              background: "#0ea5e9",
              color: "#fff",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              display: "inline-block",
              marginBottom: "12px"
            }}>
              📍 {pkg.destination || "Beautiful India"}
            </span>
            <h1 style={{ color: "#fff", fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "0 0 10px", fontWeight: "800", lineHeight: 1.2 }}>
              {pkgTitle}
            </h1>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "14px", color: "#cbd5e1" }}>
              <span>🕒 {pkg.duration || "Custom duration"}</span>
              <span>⭐ 4.8 Ratings</span>
              <span>🏷️ Guaranteed Best Price</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div style={{
          maxWidth: "1200px",
          margin: "40px auto 80px",
          padding: "0 1.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          fontFamily: "'Segoe UI', sans-serif",
          boxSizing: "border-box"
        }}>
          
          {/* Left Column: Itinerary Details */}
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "30px" }}>
            
            {/* Overview Card */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "28px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: "0 0 16px" }}>
                Package Overview
              </h2>
              <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.7", margin: 0 }}>
                {pkg.description || `Embark on an unforgettable vacation to ${pkg.destination || "our prime destination"}. This meticulously designed package features handpicked resorts, private transfers, customized sightseeing, and professional assistance. Whether you are traveling as a family, on a honeymoon, or looking for group adventure, this package guarantees high luxury, perfect security, and breathtaking views.`}
              </p>
            </div>

            {/* Itinerary Milestones */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "28px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: "0 0 24px" }}>
                Suggested Itinerary Details
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                
                {[
                  { day: "Day 1", title: "Arrival & Leisure Tour", desc: "Arrive at airport/station. Meet our representative, take private transfer to your pre-booked premium hotel. Check in, settle down and spend your evening exploring nearby local markets or beaches." },
                  { day: "Day 2", title: "Scenic Views & Guided Exploration", desc: "Enjoy a rich hotel breakfast, then set off for full-day premium sightseeing with local expert guides. Witness stunning waterfalls, heritage architectures, and beautiful scenic spots." },
                  { day: "Day 3", title: "Local Excursions & Adventure Activities", desc: "Indulge in recreational adventure sports, water rides, or dynamic trekking pathways. Capture memorable photos during gorgeous viewpoints." },
                  { day: "Day 4", title: "Farewell & Return Departure", desc: "Enjoy a final luxurious breakfast at hotel. Complete checkout processes, transfer privately to airport or railway station for your onward return journey home with lifetime memories." }
                ].map((step, index) => (
                  <div key={index} style={{ display: "flex", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: "#0ea5e9",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flexShrink: 0
                      }}>
                        {step.day}
                      </div>
                      {index < 3 && <div style={{ width: "2px", background: "#cbd5e1", flex: 1, margin: "8px 0" }} />}
                    </div>
                    <div>
                      <h4 style={{ margin: "4px 0 6px", color: "#0f172a", fontSize: "16px", fontWeight: "600" }}>{step.title}</h4>
                      <p style={{ margin: 0, color: "#64748b", fontSize: "14px", lineHeight: 1.5 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
                
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form & Booking */}
          <div style={{ display: "flex", flexDirection: "column", gap: "30px", height: "fit-content", position: "sticky", top: "100px" }}>
            
            {/* Price Box */}
            <div style={{
              background: "linear-gradient(135deg, #0ea5e9, #0369a1)",
              borderRadius: "16px",
              padding: "28px",
              color: "#fff",
              boxShadow: "0 10px 25px -5px rgba(14, 165, 233, 0.3)"
            }}>
              <span style={{ fontSize: "13px", color: "#e0f2fe", fontWeight: "600" }}>Starting price per person</span>
              <div style={{ display: "flex", alignItems: "baseline", gap: "6px", margin: "8px 0" }}>
                <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#fff", margin: 0 }}>
                  ₹{Number(pkg.price).toLocaleString("en-IN")}
                </h2>
                <span style={{ fontSize: "14px", color: "#cbd5e1" }}>/person</span>
              </div>
              <p style={{ fontSize: "12px", color: "#e0f2fe", margin: 0, lineHeight: 1.4 }}>
                *Dynamic prices apply based on group size, seasons, and accommodation customizations.
              </p>
            </div>

            {/* Enquiry Form Box */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "28px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: "0 0 6px" }}>
                Enquire About This Tour
              </h3>
              <p style={{ color: "#64748b", fontSize: "13px", margin: "0 0 20px" }}>
                Get a free customized itinerary and price quote from our holiday experts.
              </p>

              {submitSuccess ? (
                <div style={{
                  background: "#d1fae5",
                  border: "1px solid #a7f3d0",
                  borderRadius: "12px",
                  padding: "16px",
                  textAlign: "center",
                  color: "#065f46"
                }}>
                  <span style={{ fontSize: "24px" }}>🎉</span>
                  <h4 style={{ margin: "8px 0 4px", fontSize: "15px" }}>Enquiry Submitted!</h4>
                  <p style={{ fontSize: "12px", margin: 0 }}>
                    Our team will contact you within 2-4 hours. Thank you!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  
                  {submitError && (
                    <div style={{ background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5", borderRadius: "8px", padding: "10px", fontSize: "12px" }}>
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@email.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="Your Contact Number"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Expected Travel Date</label>
                    <input
                      type="date"
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Custom Requirements (Optional)</label>
                    <textarea
                      placeholder="Group size, hotel choices, or dynamic custom details..."
                      rows="3"
                      value={formMsg}
                      onChange={(e) => setFormMsg(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px", fontFamily: "inherit" }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      background: "#0ea5e9",
                      color: "#fff",
                      border: "none",
                      borderRadius: "8px",
                      padding: "12px",
                      fontWeight: "700",
                      cursor: "pointer",
                      fontSize: "14px",
                      marginTop: "6px",
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.target.style.background = "#0284c7"}
                    onMouseLeave={(e) => e.target.style.background = "#0ea5e9"}
                  >
                    {submitting ? "Sending..." : "Submit Free Enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
