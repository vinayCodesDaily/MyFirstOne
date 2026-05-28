import { useState } from "react";

/**
 * DestinationCard — reusable tile for a single destination.
 *
 * Expected `dest` shape from your PHP API:
 * {
 *   id:           number | string
 *   name:         string    — "Andaman Islands"
 *   image:        string    — image URL
 *   category?:    string    — "Beach" | "Hill Station" | "Heritage" | "Adventure" | "Wildlife"
 *   description?: string    — short one-liner
 *   packages_count?: number — 12  (number of available packages)
 *   starting_price?: number — 15999
 * }
 *
 * Props:
 *   dest     — destination object (required)
 *   featured — boolean: first card gets taller treatment (optional)
 */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=600&q=70";

const CATEGORY_COLORS = {
  Beach:         { bg: "#dbeafe", text: "#1d4ed8" },
  "Hill Station":{ bg: "#dcfce7", text: "#166534" },
  Heritage:      { bg: "#fef3c7", text: "#92400e" },
  Adventure:     { bg: "#fee2e2", text: "#991b1b" },
  Wildlife:      { bg: "#f3e8ff", text: "#6b21a8" },
};

export default function DestinationCard({ dest, featured = false }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered]   = useState(false);

  const {
    id,
    name             = "Destination",
    image,
    category,
    description      = "",
    packages_count,
    starting_price,
  } = dest;

  const imgSrc      = (!image || imgError) ? FALLBACK_IMAGE : image;
  const catStyle    = CATEGORY_COLORS[category] ?? { bg: "#f1f5f9", text: "#475569" };
  const cardHeight  = "280px";

  return (
    <a
      href={`/destinations/${id}`}
      title={`Explore ${name}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "block",
        height: cardHeight,
        width: "100%",
        borderRadius: "16px",
        overflow: "hidden",
        textDecoration: "none",
        cursor: "pointer",
        flexShrink: 0,
        boxShadow: hovered
          ? "0 16px 40px rgba(0,0,0,0.2)"
          : "0 2px 10px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "none",
      }}
    >
      {/* Background image */}
      <img
        src={imgSrc}
        alt={name}
        onError={() => setImgError(true)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform 0.4s ease",
          transform: hovered ? "scale(1.07)" : "scale(1)",
        }}
      />

      {/* Dark gradient overlay — stronger at bottom */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: hovered
          ? "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%)"
          : "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 55%)",
        transition: "background 0.3s ease",
      }} />

      {/* Category badge — top left */}
      {category && (
        <span style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          background: catStyle.bg,
          color: catStyle.text,
          fontSize: "11px",
          fontWeight: "700",
          padding: "3px 10px",
          borderRadius: "20px",
          letterSpacing: "0.03em",
          fontFamily: "'Segoe UI', sans-serif",
        }}>
          {category}
        </span>
      )}

      {/* Packages count badge — top right */}
      {packages_count !== undefined && (
        <span style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "rgba(0,0,0,0.45)",
          color: "#fff",
          fontSize: "11px",
          fontWeight: "600",
          padding: "3px 10px",
          borderRadius: "20px",
          backdropFilter: "blur(4px)",
          fontFamily: "'Segoe UI', sans-serif",
        }}>
          {packages_count} packages
        </span>
      )}

      {/* Bottom info */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "16px",
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        <h3 style={{
          color: "#fff",
          fontSize: featured ? "22px" : "17px",
          fontWeight: "700",
          margin: "0 0 4px",
          lineHeight: 1.2,
          textShadow: "0 1px 6px rgba(0,0,0,0.5)",
        }}>
          {name}
        </h3>

        {/* Description — only shows on hover or featured */}
        {description && (featured || hovered) && (
          <p style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: "13px",
            margin: "0 0 8px",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {description}
          </p>
        )}

        {/* Starting price row */}
        {starting_price && (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "6px",
          }}>
            <span style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "12px",
            }}>
              Starting from{" "}
              <strong style={{ color: "#fff", fontSize: "14px" }}>
                ₹{starting_price.toLocaleString("en-IN")}
              </strong>
            </span>

            {/* Explore arrow — appears on hover */}
            <span style={{
              background: "#0ea5e9",
              color: "#fff",
              borderRadius: "20px",
              padding: "4px 12px",
              fontSize: "12px",
              fontWeight: "600",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(8px)",
              transition: "opacity 0.2s, transform 0.2s",
              whiteSpace: "nowrap",
            }}>
              Explore →
            </span>
          </div>
        )}

        {/* If no price, show explore arrow anyway on hover */}
        {!starting_price && hovered && (
          <span style={{
            display: "inline-block",
            background: "#0ea5e9",
            color: "#fff",
            borderRadius: "20px",
            padding: "4px 14px",
            fontSize: "12px",
            fontWeight: "600",
            marginTop: "6px",
          }}>
            Explore →
          </span>
        )}
      </div>
    </a>
  );
}

