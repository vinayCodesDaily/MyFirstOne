import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const API_BASE = "http://127.0.0.1:8000/api";

const POPULAR_DESTINATIONS = [
  "Andaman Islands",
  "Goa",
  "Kerala",
  "Rajasthan",
  "Himachal Pradesh",
  "Kashmir",
  "Ooty",
  "Coorg",
  "Pondicherry",
  "Manali",
  "Other"
];

export default function EnquiryPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    setError(null);

    const payload = {
      name,
      email,
      phone,
      destination,
      travel_date: travelDate,
      message,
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
        throw new Error(resData.message || "Failed to submit enquiry. Check field constraints.");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setDestination("");
      setTravelDate("");
      setMessage("");
    } catch (err) {
      setError(err.message || "Unable to reach travel server. Please check XAMPP local status.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 1.5rem 80px", maxWidth: "1200px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px", fontFamily: "'Segoe UI', sans-serif" }}>
          <span style={{
            background: "#fee2e2",
            color: "#b91c1c",
            fontSize: "12px",
            fontWeight: "700",
            padding: "4px 14px",
            borderRadius: "20px",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            Get In Touch
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: "800", color: "#0f172a", margin: "12px 0 8px" }}>
            Contact & Plan Your Trip
          </h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxW: "600px", margin: "0 auto", lineHeight: "1.6" }}>
            Have a custom travel route or specific hotel requests? Fill out our quick form and our agents will design a quote.
          </p>
        </div>

        {/* Form and Contact Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          fontFamily: "'Segoe UI', sans-serif",
          boxSizing: "border-box"
        }}>
          
          {/* Left Panel: Contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            
            {/* Quick Contact Cards */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "28px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: "0 0 16px" }}>
                Company Head Office
              </h3>
              <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6", margin: "0 0 20px" }}>
                Sree Gowthamaaditya Holidays & Resorts (SGA)<br />
                India's Trusted Custom Trip Partner.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ width: "36px", height: "36px", background: "#e0f2fe", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", flexShrink: 0, color: "#0284c7", fontWeight: "bold" }}>
                    <span style={{ margin: "auto" }}>📞</span>
                  </div>
                  <div>
                    <span style={{ fontSize: "12px", color: "#94a3b8", display: "block" }}>Call Our Hotline</span>
                    <a href="tel:9281111733" style={{ color: "#0f172a", fontSize: "15px", fontWeight: "600", textDecoration: "none" }}>+91 9281111733</a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ width: "36px", height: "36px", background: "#e0f2fe", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", flexShrink: 0, color: "#0284c7", fontWeight: "bold" }}>
                    <span style={{ margin: "auto" }}>✉️</span>
                  </div>
                  <div>
                    <span style={{ fontSize: "12px", color: "#94a3b8", display: "block" }}>Email Address</span>
                    <a href="mailto:support@sgholidaysresorts.com" style={{ color: "#0f172a", fontSize: "15px", fontWeight: "600", textDecoration: "none" }}>support@sgholidaysresorts.com</a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ width: "36px", height: "36px", background: "#e0f2fe", borderRadius: "50%", display: "flex", alignItems: "center", justifyCenter: "center", flexShrink: 0, color: "#0284c7", fontWeight: "bold" }}>
                    <span style={{ margin: "auto" }}>🏆</span>
                  </div>
                  <div>
                    <span style={{ fontSize: "12px", color: "#94a3b8", display: "block" }}>Award Recognition</span>
                    <span style={{ color: "#0f172a", fontSize: "14px", fontWeight: "600" }}>National Award Travel Brand</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Support Message */}
            <div style={{
              background: "linear-gradient(135deg, #0ea5e9, #0369a1)",
              borderRadius: "16px",
              padding: "28px",
              color: "#fff",
              boxShadow: "0 10px 15px -3px rgba(14, 165, 233, 0.2)"
            }}>
              <h3 style={{ color: "#fff", margin: "0 0 10px", fontSize: "18px" }}>24/7 Travel Assistance</h3>
              <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "#e0f2fe" }}>
                Our dynamic customer support is available round the clock. We assist you during departures, resort check-ins, local transfers, and emergency itinerary customisations.
              </p>
            </div>
          </div>

          {/* Right Panel: Enquiry Form */}
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)" }}>
            <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: "0 0 20px" }}>
              Custom Enquiry Form
            </h3>

            {success ? (
              <div style={{
                background: "#d1fae5",
                border: "1px solid #a7f3d0",
                borderRadius: "12px",
                padding: "24px",
                textAlign: "center",
                color: "#065f46"
              }}>
                <span style={{ fontSize: "40px" }}>🎉</span>
                <h3 style={{ margin: "16px 0 6px" }}>Enquiry Received!</h3>
                <p style={{ fontSize: "14px", margin: "0 0 20px" }}>
                  Your detailed travel enquiry has been saved dynamically in our database. One of our destination experts will connect with you via call/email shortly.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  style={{
                    background: "#059669",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px 20px",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                
                {error && (
                  <div style={{ background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5", borderRadius: "8px", padding: "12px", fontSize: "13px" }}>
                    {error}
                  </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", flexWrap: "wrap" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", flexWrap: "wrap" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="Your Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Expected Date</label>
                    <input
                      type="date"
                      required
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Preferred Destination</label>
                  <select
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px", background: "#fff" }}
                  >
                    <option value="" disabled>Select Destination...</option>
                    {POPULAR_DESTINATIONS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Your Message / Custom Requirements</label>
                  <textarea
                    required
                    placeholder="Tell us about the number of travelers, budget guidelines, customized tour requests..."
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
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
                    fontSize: "15px",
                    marginTop: "6px",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={(e) => e.target.style.background = "#0284c7"}
                  onMouseLeave={(e) => e.target.style.background = "#0ea5e9"}
                >
                  {submitting ? "Submitting..." : "Send Custom Tour Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
