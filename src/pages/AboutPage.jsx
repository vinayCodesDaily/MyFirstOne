import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function AboutPage() {
  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "80px 0 0" }}>
        
        {/* Banner */}
        <div style={{
          position: "relative",
          height: "360px",
          background: "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
          fontFamily: "'Segoe UI', sans-serif"
        }}>
          <div style={{ padding: "0 1.5rem", maxWidth: "800px" }}>
            <span style={{
              background: "rgba(255, 255, 255, 0.2)",
              color: "#fff",
              padding: "4px 14px",
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              display: "inline-block",
              marginBottom: "12px"
            }}>
              National Award-winning Brand
            </span>
            <h1 style={{ color: "#fff", fontSize: "clamp(2rem, 5vw, 3rem)", margin: "0 0 12px", fontWeight: "800" }}>
              About SG Holidays & Resorts
            </h1>
            <p style={{ color: "#e0f2fe", fontSize: "16px", lineHeight: "1.6", margin: 0 }}>
              Crafting premium travel experiences across domestic beaches, scenic hill stations, and cultural heritage sites for over a decade.
            </p>
          </div>
        </div>

        {/* Corporate Info Section */}
        <div style={{
          maxWidth: "1200px",
          margin: "60px auto 40px",
          padding: "0 1.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "center",
          fontFamily: "'Segoe UI', sans-serif",
          boxSizing: "border-box"
        }}>
          <div>
            <h2 style={{ fontSize: "24px", fontWeight: "700", color: "#0f172a", margin: "0 0 16px" }}>
              Our Story & Heritage
            </h2>
            <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.7", marginBottom: "16px" }}>
              Sree Gowthamaaditya Holidays & Resorts (SGA) began with a single mission: to redefine hospitality and vacation experiences. Today, we stand proud as a premier national travel brand recognized for quality services.
            </p>
            <p style={{ color: "#475569", fontSize: "15px", lineHeight: "1.7", marginBottom: "20px" }}>
              From seamless flight booking integrations to customized luxury resort stays and private guide assistance, we take care of all minor details so that you can relax and create timeless memories with your family and companions.
            </p>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <div>
                <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0ea5e9", margin: "0 0 4px" }}>10+</h3>
                <span style={{ fontSize: "13px", color: "#64748b" }}>Years Experience</span>
              </div>
              <div>
                <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0ea5e9", margin: "0 0 4px" }}>5000+</h3>
                <span style={{ fontSize: "13px", color: "#64748b" }}>Happy Travelers</span>
              </div>
              <div>
                <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0ea5e9", margin: "0 0 4px" }}>50+</h3>
                <span style={{ fontSize: "13px", color: "#64748b" }}>Indian Destinations</span>
              </div>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80"
              alt="Holiday Experience"
              style={{ width: "100%", borderRadius: "20px", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.08)" }}
            />
            <div style={{
              position: "absolute",
              bottom: "-20px",
              right: "-20px",
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "16px 20px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
              maxWidth: "200px",
              display: "none" // hidden on smaller screens, shown if grid is wide
            }}>
              <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>Awarded</span>
              <strong style={{ color: "#0f172a", fontSize: "14px" }}>#1 Custom Tour Agency</strong>
            </div>
          </div>
        </div>

        {/* Why Choose Us component embedded to provide a beautiful difference */}
        <WhyChooseUs />

        {/* Call to Action banner */}
        <div style={{
          background: "#0f172a",
          padding: "60px 1.5rem",
          color: "#fff",
          textAlign: "center",
          fontFamily: "'Segoe UI', sans-serif"
        }}>
          <h2 style={{ color: "#fff", fontSize: "24px", fontWeight: "700", margin: "0 0 12px" }}>
            Ready to Plan Your Next Grand Vacation?
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "15px", maxW: "500px", margin: "0 auto 24px" }}>
            Connect with our national award-winning travel experts and secure the guaranteed lowest pricing today.
          </p>
          <a
            href="/enquiry"
            style={{
              display: "inline-block",
              background: "#0ea5e9",
              color: "#fff",
              textDecoration: "none",
              fontWeight: "700",
              padding: "12px 30px",
              borderRadius: "8px",
              transition: "background 0.2s"
            }}
            onMouseEnter={e => e.target.style.background = "#0284c7"}
            onMouseLeave={e => e.target.style.background = "#0ea5e9"}
          >
            Get a Custom Quote
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
