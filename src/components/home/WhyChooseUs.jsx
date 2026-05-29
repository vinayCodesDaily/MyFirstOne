import { useState, useEffect, useRef } from "react";

const FEATURES = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "100% Safe & Trusted",
    description: "All our packages are verified and backed by a decade of trusted operations. Your safety is our first priority.",
    color: "#0ea5e9",
    bg: "#e0f2fe",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Hassle-Free Planning",
    description: "From flights to hotels to sightseeing — we handle every detail so you can focus on enjoying your trip.",
    color: "#10b981",
    bg: "#d1fae5",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "Best Price Guarantee",
    description: "We negotiate the best deals with hotels and airlines so you get maximum value for every rupee you spend.",
    color: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Expert Travel Guides",
    description: "Our experienced team has explored every destination personally and provides insider tips you won't find online.",
    color: "#8b5cf6",
    bg: "#ede9fe",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Personalised Itineraries",
    description: "Every traveller is different. We craft custom itineraries tailored to your budget, style, and travel goals.",
    color: "#ec4899",
    bg: "#fce7f3",
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.61 3.43 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "24/7 Customer Support",
    description: "Travelling abroad or facing an issue mid-trip? Our support team is available round the clock to help you.",
    color: "#ef4444",
    bg: "#fee2e2",
  },
];

const STATS = [
  { value: "5000+", label: "Happy Travellers" },
  { value: "50+", label: "Destinations" },
  { value: "200+", label: "Tour Packages" },
  { value: "10+", label: "Years Experience" },
];

export default function WhyChooseUs() {
  return (
    <section style={{
      padding: "80px 1.5rem",
      maxWidth: "1200px",
      margin: "0 auto",
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <span style={{
          display: "inline-block",
          background: "#ede9fe",
          color: "#6d28d9",
          fontSize: "12px",
          fontWeight: "600",
          letterSpacing: "0.1em",
          padding: "4px 14px",
          borderRadius: "20px",
          marginBottom: "12px",
          textTransform: "uppercase",
        }}>
          Why Travel With Us
        </span>
        <h2 style={{
          fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
          fontWeight: "700",
          color: "#e1e7f3ff",
          margin: "0 0 12px",
        }}>
          The SG Holidays Difference
        </h2>
        <p style={{
          color: "#64748b",
          fontSize: "16px",
          maxWidth: "500px",
          margin: "0 auto",
          lineHeight: 1.6,
        }}>
          We don't just book trips — we craft experiences that stay with you forever
        </p>
      </div>

      {/* Feature cards grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px",
        marginBottom: "72px",
      }}>
        {FEATURES.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>

      {/* Stats strip */}
      <div style={{
        background: "#0f172a",
        borderRadius: "20px",
        padding: "40px 32px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        gap: "24px",
        textAlign: "center",
      }}>
        {STATS.map((stat) => (
          <AnimatedStat key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        border: "1px solid #f1f5f9",
        borderRadius: "16px",
        padding: "28px 24px",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, opacity 0.5s ease",
        transitionDelay: `${index * 60}ms`,
        transform: visible
          ? hovered ? "translateY(-5px)" : "translateY(0)"
          : "translateY(20px)",
        opacity: visible ? 1 : 0,
        boxShadow: hovered
          ? "0 12px 32px rgba(0,0,0,0.1)"
          : "0 2px 8px rgba(0,0,0,0.04)",
        borderColor: hovered ? feature.color : "#f1f5f9",
        cursor: "default",
      }}
    >
      {/* Icon circle */}
      <div style={{
        width: "56px",
        height: "56px",
        borderRadius: "14px",
        background: hovered ? feature.color : feature.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "20px",
        transition: "background 0.25s ease",
        color: hovered ? "#fff" : feature.color,
        flexShrink: 0,
      }}>
        {feature.icon}
      </div>

      <h3 style={{
        fontSize: "16px",
        fontWeight: "600",
        color: "#0f172a",
        margin: "0 0 10px",
        lineHeight: 1.3,
      }}>
        {feature.title}
      </h3>

      <p style={{
        color: "#64748b",
        fontSize: "14px",
        lineHeight: 1.65,
        margin: 0,
      }}>
        {feature.description}
      </p>
    </div>
  );
}

function AnimatedStat({ stat }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transition: "opacity 0.6s ease, transform 0.6s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
      }}
    >
      <div style={{
        fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
        fontWeight: "700",
        color: "#38bdf8",
        lineHeight: 1,
        marginBottom: "6px",
      }}>
        {stat.value}
      </div>
      <div style={{
        color: "#94a3b8",
        fontSize: "13px",
        letterSpacing: "0.04em",
      }}>
        {stat.label}
      </div>
    </div>
  );
}
