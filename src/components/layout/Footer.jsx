import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h3>About SG Holidays Resorts</h3>
          <p>Explore unforgettable travel experiences across India and beyond. Our curated packages ensure comfort, adventure, and memories that last a lifetime.</p>
        </div>

        <div style={styles.section}>
          <h3>Quick Links</h3>
          <ul style={styles.list}>
            <li><a href="/" style={styles.link}>Home</a></li>
            <li><a href="/packages" style={styles.link}>Packages</a></li>
            <li><a href="/destinations" style={styles.link}>Destinations</a></li>
            <li><a href="/about" style={styles.link}>About Us</a></li>
          </ul>
        </div>

        <div style={styles.section}>
          <h3>Follow Us</h3>
          <div style={styles.social}>
            <a href="#" style={styles.socialLink}>Facebook</a>
            <a href="#" style={styles.socialLink}>Twitter</a>
            <a href="#" style={styles.socialLink}>Instagram</a>
          </div>
        </div>

        <div style={styles.section}>
          <h3>Contact</h3>
          <p>Email: <a href="mailto:info@sgholidaysresorts.com" style={styles.link}>info@sgholidaysresorts.com</a></p>
          <p>Phone: +91‑800‑123‑4567</p>
        </div>
      </div>

      <div style={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} SG Holidays Resorts. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "linear-gradient(135deg, #0d47a1, #1976d2)",
    color: "#fff",
    padding: "60px 20px",
    marginTop: "50px",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  section: {
    padding: "10px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    color: "#ffeb3b",
    textDecoration: "none",
  },
  social: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  socialLink: {
    color: "#ffeb3b",
    textDecoration: "none",
    fontWeight: "500",
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.3)",
    paddingTop: "20px",
    marginTop: "20px",
    fontSize: "0.9rem",
  },
};