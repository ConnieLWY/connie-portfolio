import { useState } from "react";
import { TOKENS } from "../../constants/theme";
import { GlassCard } from "../ui/Layout";

export function ProjectCarousel({
  title,
  subtitle,
  items,
  accent = TOKENS.cyan,
  isMobile = false,
  height = 360,
}) {
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];

  if (!items?.length) return null;

  const goPrev = () =>
    setIndex(
      (currentIndex) => (currentIndex - 1 + items.length) % items.length,
    );
  const goNext = () =>
    setIndex((currentIndex) => (currentIndex + 1) % items.length);

  return (
    <GlassCard
      style={{
        padding: isMobile ? 12 : 18,
        marginBottom: 18,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 14,
        }}
      >
        <div>
          <div
            className="panel-label"
            style={{ color: accent, marginBottom: 8 }}
          >
            PROJECT GALLERY
          </div>
          <div
            style={{
              color: TOKENS.text,
              fontSize: isMobile ? 22 : 28,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              marginBottom: 8,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <p
              style={{
                margin: 0,
                color: TOKENS.soft,
                fontSize: 13,
                lineHeight: 1.7,
                maxWidth: 640,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={goPrev}
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              border: `1px solid ${TOKENS.border}`,
              background: "rgba(255,255,255,0.03)",
              color: TOKENS.text,
              cursor: "pointer",
            }}
          >
            ←
          </button>
          <button
            onClick={goNext}
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              border: `1px solid ${TOKENS.border}`,
              background: "rgba(255,255,255,0.03)",
              color: TOKENS.text,
              cursor: "pointer",
            }}
          >
            →
          </button>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          minHeight: isMobile ? "auto" : height,
          borderRadius: isMobile ? 16 : 22,
          overflow: "hidden",
          border: `1px solid ${TOKENS.border}`,
          background: TOKENS.panelSolid,
        }}
      >
        <img
          src={current.image}
          alt={current.title}
          style={{
            position: isMobile ? "relative" : "absolute",
            inset: 0,
            width: "100%",
            height: isMobile ? 230 : "100%",
            objectFit: isMobile ? "contain" : "cover",
            background: "#04111f",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(4,17,31,0.08) 0%, rgba(4,17,31,0.2) 42%, rgba(4,17,31,0.94) 100%)",
            display: isMobile ? "none" : "block",
          }}
        />
        <div
          style={{
            position: isMobile ? "relative" : "absolute",
            left: isMobile ? "auto" : 18,
            right: isMobile ? "auto" : 18,
            bottom: isMobile ? "auto" : 18,
            display: "flex",
            justifyContent: "space-between",
            alignItems: isMobile ? "stretch" : "flex-end",
            gap: isMobile ? 14 : 16,
            flexWrap: "wrap",
            padding: isMobile ? "14px 14px 16px" : 0,
            background: isMobile ? "rgba(4,17,31,0.78)" : "transparent",
          }}
        >
          <div style={{ maxWidth: isMobile ? "100%" : 520 }}>
            <div
              className="panel-label"
              style={{ color: accent, marginBottom: 8 }}
            >
              SHOT {String(index + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                color: TOKENS.text,
                fontSize: isMobile ? 22 : 30,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                marginBottom: 8,
              }}
            >
              {current.title}
            </div>
            <div style={{ color: TOKENS.soft, fontSize: 13, lineHeight: 1.7 }}>
              {current.detail}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: isMobile ? "nowrap" : "wrap",
              justifyContent: isMobile ? "flex-start" : "flex-end",
              maxWidth: isMobile ? "100%" : 360,
              overflowX: isMobile ? "auto" : "visible",
              paddingBottom: isMobile ? 2 : 0,
            }}
          >
            {items.map((item, itemIndex) => (
              <button
                key={`${item.title}-${itemIndex}`}
                onClick={() => setIndex(itemIndex)}
                style={{
                  border:
                    itemIndex === index
                      ? `1px solid ${accent}`
                      : `1px solid ${TOKENS.border}`,
                  background:
                    itemIndex === index ? `${accent}1f` : "rgba(4,17,31,0.48)",
                  color: itemIndex === index ? TOKENS.text : TOKENS.soft,
                  borderRadius: 999,
                  padding: "8px 12px",
                  fontSize: 11,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
