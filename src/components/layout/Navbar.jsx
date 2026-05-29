import { useState, useEffect } from "react";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/enquiry" },
  
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("popstate", handleLocationChange);
    document.addEventListener("click", handleLocationChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("popstate", handleLocationChange);
      document.removeEventListener("click", handleLocationChange);
    };
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">

        {/* Logo */}
        {/* Logo */}
        <a href="/" className="logo">
          <img className="logo-img"
            src="https://sgholidaysresorts.com/wp-content/uploads/2022/03/SGA-Trasparent-logo.webp"
            alt="SGA Transparent logo"
            width="80"
            height="100"
            loading="lazy"
          />

          <div>
            {/* <div className="logo-title">SG Holidays</div> */}
            {/* <div className="logo-sub">& RESORTS</div>*/}
          </div>
        </a>
        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`nav-link ${currentPath === link.href ? "active" : ""}`}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="https://hopatlas.com/" className={`flight-btn ${currentPath === "https://hopatlas.com/" ? "active-btn" : ""}`}>
              Flight Booking
            </a>
          </li>

          <li>
            <a href="/enquiry" className={`book-btn ${currentPath === "/enquiry" ? "active-btn" : ""}`}>
              Book Now
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "bar rotate1" : "bar"} />
          <span className={menuOpen ? "bar hide" : "bar"} />
          <span className={menuOpen ? "bar rotate2" : "bar"} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                className={currentPath === link.href ? "active-mobile" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/enquiry" className="mobile-book">
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}