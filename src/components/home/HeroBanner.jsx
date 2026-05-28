import { useState } from "react";
import "./HeroBanner.css";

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
  "Manali",
];

export default function HeroBanner() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);

    if (val.trim().length > 0) {
      setSuggestions(
        DESTINATIONS.filter((d) =>
          d.toLowerCase().includes(val.toLowerCase())
        )
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (dest) => {
    setQuery(dest);
    setSuggestions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (query.trim()) {
      window.location.href = `/packages?search=${encodeURIComponent(query)}`;
    }
  };

  return (
    <section className="hero-banner">

      <div className="hero-bg" />

      <div className="hero-overlay" />

      <div className="hero-content">

        <div className="hero-badge">
          India's Trusted Travel Partner
        </div>

        <p className="hero-subtitle">
          Best Tour Travel Agency in India
        </p>

        <h1 className="hero-title">
          Your Dream Holiday
          <br />
          <span>Starts Here</span>
        </h1>

        <p className="hero-description">
          Handcrafted packages to beaches, mountains,
          and heritage destinations across India.
        </p>

        {/* Search Form */}
        <form className="hero-search-form" onSubmit={handleSubmit}>

          <div className="hero-search-box">

            <div className="search-icon">
              🔍
            </div>

            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Search destinations, packages..."
              className="hero-search-input"
            />

            <button type="submit" className="hero-search-btn">
              Search
            </button>
          </div>

          {suggestions.length > 0 && (
            <ul className="hero-suggestions">

              {suggestions.map((dest) => (
                <li
                  key={dest}
                  onClick={() => handleSelect(dest)}
                  className="hero-suggestion-item"
                >
                  📍 {dest}
                </li>
              ))}

            </ul>
          )}

        </form>

        {/* CTA Buttons */}
        <div className="hero-buttons">

          <a href="/packages" className="primary-btn">
            Explore Packages
          </a>

          <a href="/enquiry" className="secondary-btn">
            Get a Free Quote
          </a>

        </div>

        {/* Stats */}
        <div className="hero-stats">

          <div className="hero-stat">
            <h3>5000+</h3>
            <p>Happy Travellers</p>
          </div>

          <div className="hero-stat">
            <h3>50+</h3>
            <p>Destinations</p>
          </div>

          <div className="hero-stat">
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

