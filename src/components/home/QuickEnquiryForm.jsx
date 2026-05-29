import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000/api";

const DESTINATIONS = [
  "Andaman Islands",
  "Goa",
  "Kerala",
  "Rajasthan",
  "Himachal Pradesh",
  "Kashmir",
  "Ooty",
  "Coorg",
  "Pondicherry",
  "Manali"
];

export default function QuickEnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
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
      message: message || `Quick enquiry for ${destination}`,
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
        throw new Error(resData.message || "Failed to submit quick enquiry.");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setDestination("");
      setMessage("");
    } catch (err) {
      setError(err.message || "Unable to reach XAMPP local server. Please verify PHP APIs.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section style={{
      padding: "80px 1.5rem",
      background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
      display: "flex",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      <div style={{
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: "24px",
        boxShadow: "0 20px 40px -15px rgba(0,0,0,0.08)",
        maxWidth: "1000px",
        width: "100%",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        overflow: "hidden"
      }}>
        
        {/* Info Column */}
        <div style={{
          background: "linear-gradient(135deg, #0ea5e9, #0369a1)",
          padding: "48px 40px",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}>
          <span style={{
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            fontSize: "11px",
            fontWeight: "700",
            padding: "4px 12px",
            borderRadius: "20px",
            textTransform: "uppercase",
            alignSelf: "flex-start",
            marginBottom: "16px"
          }}>
            Fast Response
          </span>
          <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: "800", margin: "0 0 12px", lineHeight: 1.25 }}>
            Need a Quick Customized Itinerary?
          </h2>
          <p style={{ color: "#e0f2fe", fontSize: "15px", lineHeight: 1.6, margin: "0 0 32px" }}>
            Submit your contacts and choice destination. Our award-winning tour operator will call you in 2 hours to help customize the entire plan.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "20px" }}>📞</span>
              <div>
                <span style={{ display: "block", fontSize: "11px", color: "#cbd5e1" }}>Quick Callback</span>
                <span style={{ fontSize: "15px", fontWeight: "600" }}>+91 9281111733</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "20px" }}>⭐</span>
              <div>
                <span style={{ display: "block", fontSize: "11px", color: "#cbd5e1" }}>Customer Ratings</span>
                <span style={{ fontSize: "15px", fontWeight: "600" }}>4.9/5 stars out of 2,000+ reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div style={{ padding: "48px 40px" }}>
          {success ? (
            <div style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "#065f46"
            }}>
              <span style={{ fontSize: "48px" }}>🎉</span>
              <h3 style={{ margin: "16px 0 8px", fontSize: "22px", fontWeight: "700" }}>Enquiry Sent!</h3>
              <p style={{ color: "#047857", fontSize: "14px", margin: "0 0 24px", lineHeight: 1.5 }}>
                Your quick query is saved directly in our database. Our representative will contact you shortly to plan the details!
              </p>
              <button
                onClick={() => setSuccess(false)}
                style={{
                  background: "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 24px",
                  fontWeight: "700",
                  cursor: "pointer"
                }}
              >
                Submit New Query
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3 style={{ margin: "0 0 4px", fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Plan My Next Vacation</h3>
              <p style={{ margin: "0 0 12px", fontSize: "13px", color: "#64748b" }}>Please provide your contact info to secure free expert advice.</p>
              
              {error && (
                <div style={{ background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5", borderRadius: "8px", padding: "10px", fontSize: "12px" }}>
                  {error}
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "4px" }}>Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "4px" }}>Mobile Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="9999999999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "4px" }}>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "4px" }}>Dream Destination</label>
                <select
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  style={{ width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px", background: "#fff" }}
                >
                  <option value="" disabled>Where do you want to go?</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#475569", marginBottom: "4px" }}>Special Travel requests (Optional)</label>
                <textarea
                  placeholder="Honeymoon setups, dynamic transfers, custom budget constraints..."
                  rows="2"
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
                  fontSize: "14px",
                  marginTop: "8px"
                }}
                onMouseEnter={e => e.target.style.background = "#0284c7"}
                onMouseLeave={e => e.target.style.background = "#0ea5e9"}
              >
                {submitting ? "Sending..." : "Submit Travel Enquiry"}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}