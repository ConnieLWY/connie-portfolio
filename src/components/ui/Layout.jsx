import { TOKENS } from "../../constants/theme";

export function Section({ id, children, style }) {
  return (
    <section
      id={id}
      style={{
        padding: "clamp(56px, 9vw, 88px) 0",
        position: "relative",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export function Shell({ children, wide = false }) {
  return (
    <div
      style={{
        maxWidth: wide ? 1240 : 1180,
        margin: "0 auto",
        padding: "0 clamp(16px, 5vw, 64px)",
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ tag, title, sub }) {
  return (
    <div style={{ marginBottom: "clamp(28px, 5vw, 42px)", textAlign: "center" }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 14px",
          borderRadius: 999,
          border: `1px solid ${TOKENS.border}`,
          color: TOKENS.cyan,
          background: "rgba(103,232,249,0.06)",
          fontSize: 10,
          letterSpacing: 2,
          textTransform: "uppercase",
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: 18,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: TOKENS.green,
            boxShadow: `0 0 16px ${TOKENS.green}`,
          }}
        />
        {tag}
      </div>
      <h2
        style={{
          fontSize: "clamp(28px, 8vw, 56px)",
          lineHeight: 1.06,
          letterSpacing: 0,
          margin: 0,
          color: TOKENS.text,
        }}
      >
        {title}
      </h2>
      <p
        style={{
          maxWidth: 760,
          margin: "16px auto 0",
          color: TOKENS.soft,
          fontSize: 15,
          lineHeight: 1.8,
        }}
      >
        {sub}
      </p>
    </div>
  );
}

export function FeatureChip({ text, color = TOKENS.cyan }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 13px",
        borderRadius: 999,
        background: `${color}12`,
        border: `1px solid ${color}20`,
        color: TOKENS.soft,
        fontSize: 12,
      }}
    >
      <span style={{ color, fontSize: 10 }}>◆</span>
      {text}
    </div>
  );
}

export function TechBadge({ name, color = TOKENS.cyan }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "7px 12px",
        borderRadius: 999,
        border: `1px solid ${color}2a`,
        background: `${color}10`,
        color,
        fontSize: 11,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {name}
    </span>
  );
}

export function GlassCard({ children, style }) {
  return (
    <div
      style={{
        background: TOKENS.panel,
        border: `1px solid ${TOKENS.border}`,
        borderRadius: 24,
        backdropFilter: "blur(22px)",
        boxShadow: "0 20px 80px rgba(0,0,0,0.25)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
