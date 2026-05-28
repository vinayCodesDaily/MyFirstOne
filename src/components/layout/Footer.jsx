export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h3>About Us</h3>
          <p>We provide the best travel experiences worldwide.</p>
        </div>

        <div style={styles.section}>
          <h3>Quick Links</h3>
          <ul style={styles.list}>
            <li><a href="#home">Home</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div style={styles.section}>
          <h3>Follow Us</h3>
          <div style={styles.social}>
            <a href="#facebook">Facebook</a> |
            <a href="#twitter">Twitter</a> |
            <a href="#instagram">Instagram</a>
          </div>
        </div>

        <div style={styles.section}>
          <h3>Contact</h3>
          <p>Email: info@travel.com</p>
          <p>Phone: +1-800-123-4567</p>
        </div>
      </div>

      <div style={styles.bottom}>
        <p>&copy; 2026 Travel Hub. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#333",
    color: "#fff",
    padding: "40px 20px",
    marginTop: "50px",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  section: {
    padding: "10px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  social: {
    display: "flex",
    gap: "10px",
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid #555",
    paddingTop: "20px",
    marginTop: "20px",
  },
};