import { useState } from "react";

/**
 * PackageCard — reusable card for a single travel package.
 *
 * Expected `pkg` shape from your PHP API:
 * {
 *   id:          number | string
 *   name:        string          — "Andaman 5 Nights Package"
 *   image:       string          — image URL or relative path
 *   destination: string          — "Andaman Islands"
 *   duration:    string | number — "5 Nights / 6 Days"  OR  5
 *   price:       number          — 24999  (per person, in INR)
 *   original_price?: number      — 29999  (for strikethrough)
 *   rating?:     number          — 4.5
 *   reviews?:    number          — 128
 *   tag?:        string          — "Best Seller" | "New" | "Limited"
 * }
 */

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=70";

export default function PackageCard({ pkg }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered]   = useState(false);

  const {
    id,
    image,
    destination = "",
    duration    = "",
    price       = 0,
    original_price,
    rating,
    reviews,
    tag,
  } = pkg;

  const name = pkg.title || pkg.name || "Holiday Package";

  const imgSrc  = (!image || imgError) ? FALLBACK_IMAGE : image;
  const discount = original_price && original_price > price
    ? Math.round(((original_price - price) / original_price) * 100)
    : null;

  const durationLabel = typeof duration === "number"
    ? `${duration} Nights`
    : duration;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #e2e8f0",
        background: "#fff",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered
          ? "0 12px 36px rgba(0,0,0,0.12)"
          : "0 2px 8px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: "210px", flexShrink: 0 }}>
        <img
          src={imgSrc}
          alt={name}
          onError={() => setImgError(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.35s ease",
            transform: hovered ? "scale(1.04)" : "scale(1)",
          }}
        />

        {/* Tag badge */}
        {tag && (
          <span style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            background: tag === "Best Seller" ? "#f59e0b"
              : tag === "New"               ? "#10b981"
              : "#0ea5e9",
            color: "#fff",
            fontSize: "11px",
            fontWeight: "700",
            padding: "3px 10px",
            borderRadius: "20px",
            letterSpacing: "0.04em",
          }}>
            {tag}
          </span>
        )}

        {/* Discount badge */}
        {discount && (
          <span style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: "#ef4444",
            color: "#fff",
            fontSize: "11px",
            fontWeight: "700",
            padding: "3px 10px",
            borderRadius: "20px",
          }}>
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>

        {/* Destination + duration row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {destination && (
            <span style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#0ea5e9",
              fontSize: "12px",
              fontWeight: "600",
            }}>
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              {destination}
            </span>
          )}
          {durationLabel && (
            <span style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#64748b",
              fontSize: "12px",
            }}>
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
              </svg>
              {durationLabel}
            </span>
          )}
        </div>

        {/* Package name */}
        <h3 style={{
          fontSize: "16px",
          fontWeight: "600",
          color: "#0f172a",
          margin: 0,
          lineHeight: 1.35,
        }}>
          {name}
        </h3>

        {/* Star rating */}
        {rating && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} width="13" height="13" viewBox="0 0 24 24"
                  fill={star <= Math.round(rating) ? "#f59e0b" : "#e2e8f0"}
                  stroke="none">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                </svg>
              ))}
            </div>
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              {rating.toFixed(1)}{reviews ? ` (${reviews} reviews)` : ""}
            </span>
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Divider */}
        <div style={{ borderTop: "1px solid #f1f5f9", marginTop: "4px" }} />

        {/* Price + CTA */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "4px",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>
                ₹{price.toLocaleString("en-IN")}
              </span>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>/person</span>
            </div>
            {original_price && original_price > price && (
              <span style={{
                fontSize: "12px",
                color: "#94a3b8",
                textDecoration: "line-through",
              }}>
                ₹{original_price.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <a
            href={`/packages/${id}`}
            style={{
              textDecoration: "none",
              background: "#0ea5e9",
              color: "#fff",
              fontSize: "13px",
              fontWeight: "600",
              padding: "9px 18px",
              borderRadius: "8px",
              transition: "background 0.15s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => e.target.style.background = "#0284c7"}
            onMouseLeave={e => e.target.style.background = "#0ea5e9"}
          >
            View Details
          </a>
        </div>
      </div>
    </article>
  );
}

