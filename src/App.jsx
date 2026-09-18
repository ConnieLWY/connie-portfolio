import { useEffect, useState } from "react";
import { TOKENS } from "./constants/theme";
import { NAV_LINKS } from "./data/navigation";
import { STACK } from "./data/system";
import { useViewport } from "./hooks/useViewport";
import { TypeWriter } from "./components/ui/TypeWriter";
import {
  FeatureChip,
  GlassCard,
  Section,
  SectionTitle,
  Shell,
  TechBadge,
} from "./components/ui/Layout";
import { ProjectCarousel } from "./components/projects/ProjectCarousel";
import connieImg from "./assets/connie.png";
import sampleImg from "./assets/sample.jpeg";
import evDashboardImg from "./assets/ev_dashboard.png";
import evChargerTestingImg from "./assets/ev_charger_testing.jpg";
import evWebAppImg from "./assets/ev_webapp.png";
import evLoadBalancingImg from "./assets/ev_load_balancing.png";
import evOcppImg from "./assets/ev_ocpp_log.png";
import evFaultAlertsImg from "./assets/ev_fault_notification.png";
import mcControllerImg from "./assets/mc_controller.jpg";
import mcDashboardImg from "./assets/mc_dashboard.png";
import mcWebAppImg from "./assets/mc_webapp.png";
import appPentas3Img from "./assets/app_pentas3.png";
import monitorTelegramImg from "./assets/monitor_telegram.png";

function ArchDiagram({ isMobile = false }) {
  const [tick, setTick] = useState(0);
  const packets = ["api", "ocpp", "mqtt", "db", "alert", "admin"];
  const activePacket = packets[tick % packets.length];

  useEffect(() => {
    const interval = setInterval(() => setTick((current) => current + 1), 1300);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    {
      id: "clients",
      label: "Web / Mobile",
      sub: "Users · Admin App",
      x: 50,
      y: 7,
      color: "#4a7a99",
      w: 26,
    },
    {
      id: "devices",
      label: "Chargers / IoT",
      sub: "OCPP · MQTT",
      x: 78,
      y: 7,
      color: TOKENS.violet,
      w: 26,
    },
    {
      id: "ops",
      label: "Admin / Ops",
      sub: "Private access",
      x: 18,
      y: 7,
      color: TOKENS.green,
      w: 24,
    },
    {
      id: "vpn",
      label: "VPN + Firewall",
      sub: "Secure network",
      x: 18,
      y: 28,
      color: TOKENS.green,
      w: 28,
    },
    {
      id: "nginx",
      label: "Nginx",
      sub: "Reverse Proxy · TLS",
      x: 50,
      y: 28,
      color: TOKENS.cyan,
      w: 22,
    },
    {
      id: "ocpp",
      label: "OCPP Service",
      sub: "1.6J · Custom Logic",
      x: 18,
      y: 52,
      color: TOKENS.green,
      w: 24,
    },
    {
      id: "api",
      label: "FastAPI",
      sub: "Core Backend · REST",
      x: 50,
      y: 52,
      color: TOKENS.gold,
      w: 22,
    },
    {
      id: "mqtt",
      label: "MQTT Broker",
      sub: "IoT Telemetry",
      x: 82,
      y: 52,
      color: TOKENS.violet,
      w: 22,
    },
    {
      id: "worker",
      label: "Worker",
      sub: "Telemetry jobs",
      x: 74,
      y: 70,
      color: TOKENS.violet,
      w: 20,
    },
    {
      id: "dashboard",
      label: "Internal UI",
      sub: "Ops dashboard",
      x: 18,
      y: 70,
      color: TOKENS.green,
      w: 22,
    },
    {
      id: "pg",
      label: "MySQL",
      sub: "Primary Database",
      x: 34,
      y: 88,
      color: "#5ab1ff",
      w: 24,
    },
    {
      id: "redis",
      label: "Redis",
      sub: "Cache · Queue",
      x: 58,
      y: 88,
      color: "#ff8a7b",
      w: 20,
    },
    {
      id: "telegram",
      label: "Telegram Alert",
      sub: "Ops Monitoring",
      x: 84,
      y: 88,
      color: "#54c6ff",
      w: 22,
    },
  ];
  const edges = [
    { from: "ops", to: "vpn", id: "admin" },
    { from: "vpn", to: "dashboard", id: "admin" },
    { from: "dashboard", to: "api", id: "admin" },
    { from: "clients", to: "nginx", id: "api" },
    { from: "devices", to: "nginx", id: "ocpp" },
    { from: "devices", to: "mqtt", id: "mqtt" },
    { from: "nginx", to: "ocpp", id: "ocpp" },
    { from: "nginx", to: "api", id: "api" },
    { from: "mqtt", to: "worker", id: "mqtt" },
    { from: "worker", to: "api", id: "mqtt" },
    { from: "worker", to: "redis", id: "mqtt" },
    { from: "api", to: "pg", id: "db" },
    { from: "api", to: "redis", id: "db" },
    { from: "api", to: "telegram", id: "alert" },
    { from: "ocpp", to: "pg", id: "db" },
    { from: "ocpp", to: "redis", id: "ocpp" },
  ];

  const findNode = (id) => nodes.find((node) => node.id === id);

  return (
    <div>
      <svg
        viewBox="0 0 100 100"
        style={{ width: "100%", height: isMobile ? 260 : 360 }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {edges.map((edge, index) => {
          const start = findNode(edge.from);
          const end = findNode(edge.to);
          const active = activePacket === edge.id;
          return (
            <g key={index}>
              <line
                x1={start.x}
                y1={start.y + 4}
                x2={end.x}
                y2={end.y - 4}
                stroke={active ? TOKENS.cyan : "#10253a"}
                strokeWidth={active ? "0.65" : "0.35"}
                strokeDasharray={active ? "2 1.5" : "none"}
              />
              {active && (
                <circle r="0.9" fill={TOKENS.cyan} filter="url(#glow)">
                  <animateMotion
                    dur="0.85s"
                    repeatCount="1"
                    path={`M ${start.x} ${start.y + 4} L ${end.x} ${end.y - 4}`}
                  />
                </circle>
              )}
            </g>
          );
        })}
        {nodes.map((node) => {
          const isActive = edges.some(
            (edge) =>
              (edge.from === node.id || edge.to === node.id) &&
              edge.id === activePacket,
          );
          return (
            <g key={node.id}>
              <rect
                x={node.x - node.w / 2}
                y={node.y - 4}
                width={node.w}
                height={8.5}
                rx="1.5"
                fill={isActive ? `${node.color}1d` : "#07111d"}
                stroke={isActive ? node.color : `${node.color}40`}
                strokeWidth={isActive ? "0.6" : "0.3"}
              />
              <text
                x={node.x}
                y={node.y + 0.8}
                textAnchor="middle"
                fontSize="2.8"
                fill={node.color}
                fontWeight="700"
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + 3.6}
                textAnchor="middle"
                fontSize="2"
                fill="#37526d"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
        {[
          ["ocpp", "OCPP Packets", TOKENS.green],
          ["mqtt", "MQTT Telemetry", TOKENS.violet],
          ["api", "API Requests", TOKENS.gold],
          ["db", "DB Queries", TOKENS.blue],
          ["alert", "Alert Dispatch", "#54c6ff"],
          ["admin", "Admin Access", TOKENS.green],
        ].map(([id, label, color]) => (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: activePacket === id ? color : TOKENS.muted,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: activePacket === id ? color : "#17304a",
                boxShadow: activePacket === id ? `0 0 10px ${color}` : "none",
              }}
            />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function Nav({ isMobile }) {
  const [scrolled, setScrolled] = useState(false);
  const primaryLinks = NAV_LINKS.filter(([label]) => label !== "Contact");
  const contactLink = NAV_LINKS.find(([label]) => label === "Contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        zIndex: 50,
        padding: isMobile ? "10px 14px" : "16px 5vw",
        background: scrolled ? "rgba(4,17,31,0.88)" : "rgba(4,17,31,0.2)",
        backdropFilter: scrolled ? "blur(22px)" : "none",
        borderBottom: scrolled
          ? `1px solid ${TOKENS.border}`
          : "1px solid transparent",
        boxShadow: scrolled ? "0 14px 40px rgba(0,0,0,0.24)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1220,
          margin: "0 auto",
          display: "flex",
          flexDirection: "row",
          gap: isMobile ? 10 : 18,
          alignItems: "center",
          justifyContent: "space-between",
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            minWidth: isMobile ? 92 : 170,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: TOKENS.green,
              boxShadow: `0 0 18px ${TOKENS.green}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: TOKENS.text,
              fontSize: isMobile ? 13 : 14,
              fontWeight: 800,
              letterSpacing: 0,
              whiteSpace: "nowrap",
            }}
          >
            Connie
          </span>
          {!isMobile && (
            <span
              style={{
                color: TOKENS.green,
                fontSize: 10,
                letterSpacing: 1.3,
                fontFamily: "'JetBrains Mono', monospace",
                whiteSpace: "nowrap",
              }}
            >
              OPEN TO WORK
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: isMobile ? 6 : 8,
            overflowX: "auto",
            padding: isMobile ? "2px 0" : 0,
            minWidth: 0,
            flex: 1,
            justifyContent: isMobile ? "flex-start" : "center",
          }}
        >
          {primaryLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              style={{
                textDecoration: "none",
                whiteSpace: "nowrap",
                color: TOKENS.soft,
                fontSize: isMobile ? 11 : 12,
                letterSpacing: 0.2,
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 999,
                padding: isMobile ? "7px 10px" : "8px 12px",
                background: "rgba(255,255,255,0.025)",
              }}
            >
              {label}
            </a>
          ))}
        </div>

        {contactLink && (
          <a
            href={contactLink[1]}
            style={{
              textDecoration: "none",
              whiteSpace: "nowrap",
              color: TOKENS.cyan,
              fontSize: isMobile ? 11 : 12,
              fontWeight: 700,
              border: `1px solid ${TOKENS.border}`,
              borderRadius: 999,
              padding: isMobile ? "8px 11px" : "9px 14px",
              background: "rgba(103,232,249,0.08)",
              flexShrink: 0,
            }}
          >
            Contact
          </a>
        )}
      </div>
    </nav>
  );
}

function Hero({ isTablet, isMobile }) {
  const summaryCards = [
    {
      eyebrow: "Role",
      title: "Full Stack",
      detail: "Frontend, Python backend, and product delivery",
      color: TOKENS.cyan,
    },
    {
      eyebrow: "Domain",
      title: "IoT Systems",
      detail: "Devices, telemetry, and realtime control flows",
      color: TOKENS.violet,
    },
    {
      eyebrow: "Strength",
      title: "Infrastructure",
      detail: "Cloud deployment, Linux ops, VPN, and monitoring",
      color: TOKENS.gold,
    },
    {
      eyebrow: "Impact",
      title: "Production Mindset",
      detail: "Built for reliability, observability, and operations",
      color: TOKENS.green,
    },
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: isMobile ? "118px 0 64px" : "104px 0 72px",
      }}
    >
      <div className="hero-grid" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 22% 20%, rgba(103,232,249,0.14), transparent 34%), radial-gradient(circle at 78% 18%, rgba(126,247,165,0.1), transparent 28%), linear-gradient(180deg, rgba(4,17,31,0.25), rgba(4,17,31,0.96))",
        }}
      />
      <Shell wide>
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "1.02fr 0.98fr",
            gap: isTablet ? 34 : 54,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(126,247,165,0.09)",
                border: "1px solid rgba(126,247,165,0.2)",
                color: TOKENS.green,
                fontSize: 11,
                letterSpacing: 1.8,
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: TOKENS.green,
                  boxShadow: `0 0 18px ${TOKENS.green}`,
                }}
              />
                  FULL STACK · IOT · INFRA
            </div>

            <h1
              style={{
                fontSize: "clamp(44px, 7.2vw, 88px)",
                lineHeight: 0.92,
                letterSpacing: "-0.07em",
                margin: 0,
                color: TOKENS.text,
              }}
            >
              Building
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(90deg, #fff 0%, #67e8f9 50%, #7ef7a5 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Software
              </span>
              <br />
              Products
            </h1>

            <div
              style={{
                marginTop: 18,
                color: TOKENS.cyan,
                fontSize: isMobile ? 15 : 18,
                minHeight: 28,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <TypeWriter
                texts={[
                  "Full stack software for web, mobile, and backend systems",
                  "React interfaces connected to real production APIs",
                  "Python backend services with FastAPI, Flask, and Django",
                  "Backend development with Node.js",
                ]}
              />
            </div>

            <p
              style={{
                marginTop: 24,
                maxWidth: 620,
                color: TOKENS.soft,
                fontSize: 17,
                lineHeight: 1.9,
              }}
            >
              Full stack software engineer working across React, Python and Node.js backend
              services, payment integrations, cloud infrastructure, and
              production platforms for web and mobile products.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 30,
              }}
            >
              <a href="#ev" className="cta cta-primary">
                Explore Projects
              </a>
              <a href="#contact" className="cta cta-secondary">
                Contact Me
              </a>
            </div>

            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                marginTop: 24,
              }}
            >
              {[
                "Full Stack Software",
                "Web & Mobile Apps",
                "Python Backend",
                "Node.js Backend",
                "Payments & Cloud",
              ].map((item) => (
                <FeatureChip key={item} text={item} />
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                inset: isMobile ? -18 : -36,
                background:
                  "radial-gradient(circle, rgba(103,232,249,0.18) 0%, rgba(4,17,31,0) 68%)",
                filter: "blur(28px)",
              }}
            />

            <GlassCard
              style={{
                position: "relative",
                overflow: "hidden",
                padding: isMobile ? 14 : 20,
                borderRadius: 30,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(103,232,249,0.09) 0%, transparent 22%, rgba(4,17,31,0.04) 100%)",
                }}
              />
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                    color: TOKENS.soft,
                    fontSize: 11,
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: 1.6,
                  }}
                >
                  <span>LIVE PROFILE SNAPSHOT</span>
                  <span style={{ color: TOKENS.green }}>PRODUCTION READY</span>
                </div>
                <div
                  style={{
                    position: "relative",
                    borderRadius: 24,
                    overflow: "hidden",
                    border: `1px solid ${TOKENS.border}`,
                  }}
                >
                  <img
                    src={connieImg}
                    alt="Connie profile"
                    style={{
                      width: "100%",
                      display: "block",
                      height: isMobile ? 340 : 620,
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(4,17,31,0.02) 0%, rgba(4,17,31,0.2) 44%, rgba(4,17,31,0.95) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 20,
                      right: 20,
                      bottom: 20,
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "6px 12px",
                        borderRadius: 999,
                        border: `1px solid ${TOKENS.border}`,
                        background: "rgba(4,17,31,0.48)",
                        color: TOKENS.cyan,
                        fontSize: 10,
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: 1.6,
                        marginBottom: 14,
                      }}
                    >
                      FULL STACK · PYTHON BACKEND · CLOUD
                    </div>
                    <div
                      style={{
                        color: "#fff",
                        fontSize: isMobile ? 28 : 38,
                        fontWeight: 800,
                        lineHeight: 1.05,
                      }}
                    >
                      Full Stack Systems
                      <br />
                      Built for Production
                    </div>
                    <p
                      style={{
                        marginTop: 12,
                        color: TOKENS.soft,
                        maxWidth: 440,
                        lineHeight: 1.7,
                      }}
                    >
                      EV charging, IoT telemetry, cloud infrastructure, and
                      backend systems built with FastAPI, Flask, and Django.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile
                      ? "1fr"
                      : "repeat(2, minmax(0, 1fr))",
                    gap: 12,
                    marginTop: 16,
                  }}
                >
                  {summaryCards.map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: "14px 14px 12px",
                        borderRadius: 18,
                        background: `${item.color}10`,
                        border: `1px solid ${item.color}20`,
                      }}
                    >
                      <div
                        style={{
                          color: TOKENS.muted,
                          fontSize: 10,
                          letterSpacing: 1.2,
                          marginBottom: 8,
                          fontFamily: "'JetBrains Mono', monospace",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.eyebrow}
                      </div>
                      <div
                        style={{
                          color: item.color,
                          fontSize: isMobile ? 19 : 22,
                          fontWeight: 800,
                          fontFamily: "'JetBrains Mono', monospace",
                          marginBottom: 6,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          color: TOKENS.soft,
                          fontSize: 11,
                          lineHeight: 1.55,
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </Shell>
    </section>
  );
}

function About({ isTablet, isMobile }) {
  const capabilityGroups = [
    {
      title: "What I Build",
      color: TOKENS.cyan,
      items: [
        "React and React Native applications",
        "Python backend services with FastAPI, Flask, and Django",
        "Node.js backend development",
        "Admin dashboards, APIs, and internal tools",
      ],
    },
    {
      title: "What I Operate",
      color: TOKENS.green,
      items: [
        "IoT device communication with OCPP and MQTT",
        "Cloud infrastructure, Linux servers, and deployments",
        "Monitoring, alerts, and production troubleshooting",
      ],
    },
  ];
  const focusCards = [
    {
      eyebrow: "Frontend",
      title: "Product Interfaces",
      detail:
        "React and React Native experiences built for real users and internal teams.",
      color: TOKENS.cyan,
    },
    {
      eyebrow: "Backend",
      title: "Python & Node.js",
      detail:
        "Backend development with Python and Node.js, including Python API and business logic layers built with FastAPI, Flask, and Django.",
      color: TOKENS.gold,
    },
    {
      eyebrow: "IoT",
      title: "Connected Devices",
      detail:
        "Telemetry, remote control, and realtime workflows across physical systems.",
      color: TOKENS.violet,
    },
    {
      eyebrow: "Infra",
      title: "Cloud Operations",
      detail:
        "Deployments, Linux servers, monitoring, and production troubleshooting.",
      color: TOKENS.green,
    },
  ];

  return (
    <Section id="about">
      <Shell>
        <SectionTitle
          tag="01 · About"
          title="Full Stack Engineering for Connected Systems"
          sub="I work across product, backend, devices, and infrastructure, with most of my experience coming from systems that have to run reliably in the real world."
        />
        <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : "repeat(2, minmax(0, 1fr))",
              gap: 12,
              marginBottom: 18,
            }}
          >
            {focusCards.map((item) => (
              <GlassCard
                key={item.title}
                style={{
                  padding: "18px 18px 16px",
                  background: `${item.color}10`,
                  border: `1px solid ${item.color}22`,
                }}
              >
                <div
                  style={{
                    color: TOKENS.muted,
                    fontSize: 11,
                    letterSpacing: 1.2,
                    marginBottom: 10,
                    fontFamily: "'JetBrains Mono', monospace",
                    textTransform: "uppercase",
                  }}
                >
                  {item.eyebrow}
                </div>
                <div
                  style={{
                    color: item.color,
                    fontSize: 24,
                    fontWeight: 800,
                    lineHeight: 1.05,
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    color: TOKENS.soft,
                    fontSize: 12,
                    lineHeight: 1.65,
                  }}
                >
                  {item.detail}
                </div>
              </GlassCard>
            ))}
        </div>
          <GlassCard style={{ padding: 28 }}>
            <div
              style={{
                padding: 20,
                borderRadius: 20,
                background:
                  "linear-gradient(135deg, rgba(103,232,249,0.12), rgba(126,247,165,0.06))",
                border: `1px solid ${TOKENS.border}`,
              }}
            >
              <div className="panel-label" style={{ marginBottom: 10 }}>
                PROFILE
              </div>
              <div
                style={{
                  color: TOKENS.text,
                  fontSize: isTablet ? 24 : 28,
                  lineHeight: 1.15,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  marginBottom: 12,
                }}
              >
                Full stack engineer building software that connects products,
                devices, and infrastructure.
              </div>
              <p
                style={{
                  margin: 0,
                  color: TOKENS.soft,
                  fontSize: 14,
                  lineHeight: 1.8,
                  maxWidth: 620,
                }}
              >
                My work spans React apps, Python and Node.js backend services, IoT
                integrations, payment gateway integration, cloud deployment,
                and operational tooling for systems that need to be usable,
                observable, and reliable in production.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isTablet ? "1fr" : "1fr 1fr",
                gap: 12,
                marginTop: 18,
              }}
            >
              {capabilityGroups.map((group) => (
                <div
                  key={group.title}
                  style={{
                    padding: 18,
                    borderRadius: 18,
                    background: `${group.color}0d`,
                    border: `1px solid ${group.color}18`,
                  }}
                >
                  <div className="panel-label" style={{ color: group.color }}>
                    {group.title}
                  </div>
                  {group.items.map((item) => (
                    <div key={item} className="list-row">
                      <span style={{ color: group.color }}>◆</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="panel-label" style={{ marginTop: 20 }}>
              CORE AREAS
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                "React & React Native",
                "FastAPI · Flask · Django",
                "Azure Cloud Deployment",
                "OCPP Integration",
                "MQTT & IoT Devices",
                "MySQL & Redis",
                "Linux Server Management",
                "Fiuu Payment Gateway",
                "TnG AutoDebit",
                "TnG EV Charging Roaming",
                "Realtime Monitoring",
                "Remote Device Control",
                "Operational Dashboards",
                "Production Troubleshooting",
              ].map((item) => (
                <FeatureChip key={item} text={item} />
              ))}
            </div>
          </GlassCard>

          
      </Shell>
    </Section>
  );
}

function EVCharging({ isTablet, isMobile }) {
  const showcasePhotos = [
    {
      title: "Charger Testing",
      detail: "On-site rollout, testing, and charger troubleshooting.",
      image: evChargerTestingImg,
    },
    {
      title: "Operations Dashboard",
      detail: "Monitoring, session status, and platform controls.",
      image: evDashboardImg,
      featured: true,
    },
    {
      title: "Charging Experience",
      detail: "User-facing app flow, payments, and charging sessions.",
      image: evWebAppImg,
    },
    {
      title: "Power & Site Monitoring",
      detail: "Monitoring site power usage and load balancing behavior",
      image: evLoadBalancingImg,
    },
    {
      title: "OCPP 1.6J Communication",
      detail:
        "Backend handling of OCPP messages, sessions, and charger control.",
      image: evOcppImg,
    },
    {
      title: "Fault Notifications",
      detail: "Alerts for charger faults, errors, and operational issues.",
      image: evFaultAlertsImg,
    },
  ];

  return (
    <Section id="ev">
      <Shell>
        <SectionTitle
          tag="02 · EV Charging"
          title="Production EV Charging Platform"
          sub="Built and maintained a complete EV charging ecosystem with OCPP communication, smart charging logic, Fiuu payment gateway integration, TnG AutoDebit, TnG EV Charging roaming, remote monitoring, and operations tooling."
        />

        <ProjectCarousel
          title="Multiple screenshots and field photos from the charging platform."
          items={showcasePhotos}
          accent={TOKENS.cyan}
          isMobile={isMobile}
          height={isMobile ? 260 : 420}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "repeat(3, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              title: "Platform Features",
              color: TOKENS.green,
              items: [
                "OCPP 1.6J communication",
                "Remote charger control",
                "Session lifecycle handling",
                "Fiuu payment gateway integration",
                "TnG AutoDebit payment flow",
                "TnG EV Charging roaming support",
                "Idle fee & reward logic",
                "RFID authentication",
                "Realtime charger status",
              ],
            },
            {
              title: "Business Logic",
              color: TOKENS.cyan,
              items: [
                "Backend-based RFID validation",
                "Unknown transaction protection",
                "Smart power allocation",
                "Location load monitoring",
                "Payment callback and transaction handling",
                "Roaming session reconciliation",
                "Operational safety checks",
                "Custom OCPP flows",
              ],
            },
            {
              title: "Hardware Operations",
              color: TOKENS.gold,
              items: [
                "Charger acceptance testing",
                "Supplier troubleshooting",
                "Firmware validation",
                "Field issue debugging",
                "Charging behavior analysis",
                "Production deployment support",
              ],
            },
          ].map((group) => (
            <GlassCard
              key={group.title}
              style={{
                padding: 20,
                background: `${group.color}08`,
                border: `1px solid ${group.color}18`,
              }}
            >
              <div className="panel-label" style={{ color: group.color }}>
                {group.title}
              </div>
              {group.items.map((item) => (
                <div key={item} className="list-row">
                  <span style={{ color: group.color }}>▶</span>
                  <span>{item}</span>
                </div>
              ))}
            </GlassCard>
          ))}
        </div>
      </Shell>
    </Section>
  );
}

function IoTSystems({ isMobile }) {
  const massageChairGallery = [
    {
      title: "Controller Board Development",
      detail:
        "Developed and integrated custom control boards for massage chair operations, device communication, session management, and remote monitoring.",
      image: mcControllerImg,
    },
    {
      title: "Massage Chair Dashboard",
      detail: "Device monitoring, session control, and operational reporting.",
      image: mcDashboardImg,
    },
    {
      title: "Massage Chair Settings Page",
      detail:
        "Internal tool for configuring massage chair parameters, modes, and behaviors.",
      image: sampleImg,
    },
  ];
  return (
    <Section
      id="iot"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(185,153,255,0.05))",
      }}
    >
      <Shell>
        <SectionTitle
          tag="03 · Connected Devices"
          title="IoT & Device Management Systems"
          sub="Connected hardware systems with remote control, monitoring, telemetry, and operational tooling beyond the EV charging platform."
        />
        <ProjectCarousel
          title="Massage Chair platform screenshots, device photos, and operations tooling."
          subtitle="This section focuses on the connected massage chair platform rather than repeating the EV charging project."
          items={massageChairGallery}
          accent={TOKENS.violet}
          isMobile={isMobile}
          height={isMobile ? 240 : 360}
        />

        <div style={{ marginBottom: 40 }}>
          <GlassCard style={{ padding: 20 }}>
            <div className="panel-label" style={{ color: TOKENS.violet }}>
              PLATFORM CAPABILITIES
            </div>
            {[
              "Remote device monitoring",
              "Session timer management",
              "Device health tracking",
              "Revenue analytics",
              "Remote reboot & control",
              "Online / offline monitoring",
            ].map((item) => (
              <div key={item} className="list-row">
                <span style={{ color: TOKENS.violet }}>▶</span>
                <span>{item}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </Shell>
    </Section>
  );
}

function Architecture({ isTablet, isMobile }) {
  return (
    <Section id="arch">
      <Shell>
        <SectionTitle
          tag="04 · Architecture"
          title="System Design & Integrations"
          sub="How backend services, device communication, queues, databases, and alerts fit together across production systems."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "1fr 0.94fr",
            gap: 20,
          }}
        >
          <GlassCard style={{ padding: isMobile ? 14 : 22 }}>
            <div className="panel-label">ANIMATED SERVICE TOPOLOGY</div>
            <ArchDiagram isMobile={isMobile} />
          </GlassCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                layer: "Devices & Clients",
                color: TOKENS.green,
                items: [
                  "EV Chargers (OCPP 1.6J)",
                  "IoT Massage Chairs (MQTT)",
                  "Vending Machines",
                  "ESP32 & Raspberry Pi",
                ],
              },
              {
                layer: "Cloud Network",
                color: TOKENS.gold,
                items: [
                  "Azure VPN Gateway",
                  "Firewall & NSG rules",
                  "Nginx reverse proxy",
                  "Environment isolation",
                ],
              },
              {
                layer: "Backend Services",
                color: TOKENS.cyan,
                items: [
                  "FastAPI core backend",
                  "OCPP WebSocket service",
                  "MQTT broker",
                  "Flask admin dashboard",
                ],
              },
              {
                layer: "Payments & Integrations",
                color: TOKENS.green,
                items: [
                  "Fiuu payment gateway",
                  "TnG AutoDebit",
                  "TnG EV Charging roaming",
                  "Payment callbacks",
                ],
              },
              {
                layer: "Data & Monitoring",
                color: TOKENS.violet,
                items: [
                  "MySQL database",
                  "Redis",
                  "Telegram alerts",
                  "Infobip OTP & SMS",
                ],
              },
            ].map((group) => (
              <GlassCard
                key={group.layer}
                style={{
                  padding: 18,
                  background: `${group.color}08`,
                  border: `1px solid ${group.color}1c`,
                }}
              >
                <div className="panel-label" style={{ color: group.color }}>
                  {group.layer}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {group.items.map((item) => (
                    <TechBadge key={item} name={item} color={group.color} />
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </Shell>
    </Section>
  );
}

function CloudInfra({ isTablet, isMobile }) {
  const infra = [
    {
      name: "Azure VMs",
      desc: "Production & staging instances",
      color: "#52a6ff",
    },
    {
      name: "Nginx",
      desc: "Reverse proxy and TLS termination",
      color: TOKENS.cyan,
    },
    {
      name: "MySQL",
      desc: "Primary relational database",
      color: TOKENS.blue,
    },
    { name: "Redis", desc: "Cache, queue, and pub/sub", color: "#ff8a7b" },
    {
      name: "Ubuntu / Linux",
      desc: "Server OS and automation",
      color: TOKENS.gold,
    },
    {
      name: "VPN Access",
      desc: "Secure remote server access",
      color: TOKENS.green,
    },
    {
      name: "CI / CD",
      desc: "Git-based deployment workflow",
      color: TOKENS.violet,
    },
    {
      name: "Containers",
      desc: "Isolated service deployment",
      color: TOKENS.cyan,
    },
  ];

  return (
    <Section
      id="cloud"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(82,166,255,0.05))",
      }}
    >
      <Shell>
        <SectionTitle
          tag="05 · Cloud & Operations"
          title="Infrastructure & Operations"
          sub="Deployment workflows, Linux server management, Azure infrastructure, and the operational side of keeping systems reliable."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : "repeat(4, minmax(0, 1fr))",
            gap: 12,
            marginBottom: 16,
          }}
        >
          {infra.map((item) => (
            <GlassCard
              key={item.name}
              style={{
                padding: 18,
                background: `${item.color}0d`,
                border: `1px solid ${item.color}18`,
              }}
            >
              <div
                style={{
                  color: item.color,
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                {item.name}
              </div>
              <div
                style={{ color: TOKENS.muted, fontSize: 12, lineHeight: 1.6 }}
              >
                {item.desc}
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard style={{ padding: 20 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isTablet
                ? "1fr"
                : "repeat(3, minmax(0, 1fr))",
              gap: 14,
            }}
          >
            {[
              {
                title: "Environment Management",
                items: [
                  "Production environment",
                  "Staging environment",
                  "Isolated databases",
                  "Separate API instances",
                  "Env-specific secrets",
                ],
              },
              {
                title: "Deployment Workflow",
                items: [
                  "Git-based workflow",
                  "Automated health checks",
                  "Rollback capability",
                  "Zero-downtime deploys",
                  "Cronjob scheduling",
                ],
              },
              {
                title: "Monitoring & Reliability",
                items: [
                  "VPN-only admin access",
                  "Firewall rule management",
                  "Log aggregation",
                  "Uptime monitoring",
                  "Telegram alert dispatch",
                ],
              },
            ].map((group) => (
              <div
                key={group.title}
                style={{
                  borderRadius: 18,
                  padding: 18,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div className="panel-label" style={{ color: TOKENS.cyan }}>
                  {group.title}
                </div>
                {group.items.map((item) => (
                  <div key={item} className="list-row">
                    <span style={{ color: TOKENS.cyan }}>◆</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </GlassCard>
      </Shell>
    </Section>
  );
}

function WebApps({ isTablet, isMobile }) {
  const appGallery = [
    {
      title: "EV Web Application",
      detail:
        "Implemented the EV charging web app, including charging flows, Fiuu payment screens, TnG AutoDebit handling, and TnG EV Charging roaming states.",
      image: evWebAppImg,
    },
    {
      title: "Massage Chair Web App",
      detail:
        "Built web interfaces for the massage chair platform from designer handoff through working product UI.",
      image: mcWebAppImg,
    },
    {
      title: "Short Drama Mobile App",
      detail:
        "Developed mobile app screens and flows from design assets into production-ready UI.",
      image: appPentas3Img,
    },
  ];

  return (
    <Section id="apps">
      <Shell>
        <SectionTitle
          tag="06 · Web & App"
          title="Web App & Mobile App Interfaces"
          sub="I translate designer-provided UI into working web and mobile applications, connecting product screens to real backend, payment, roaming, and platform logic."
        />
        <ProjectCarousel
          title="Web and mobile product work implemented from design into functional UI."
          subtitle="Including the EV charging web app with payment and roaming flows, the massage chair web app, and a short drama mobile app."
          items={appGallery}
          accent={TOKENS.cyan}
          isMobile={isMobile}
          height={isMobile ? 240 : 360}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "repeat(3, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              title: "Design to UI",
              color: TOKENS.cyan,
              items: [
                "Implemented from designer-provided screens",
                "Turned visual designs into responsive interfaces",
                "Connected product UI to working application logic",
                "Mapped payment into usable UI flows",
              ],
            },
            {
              title: "Projects",
              color: TOKENS.green,
              items: [
                "EV charging web app",
                "Fiuu payment and TnG AutoDebit screens",
                "Massage chair web app",
                "Short drama mobile app",
              ],
            },
            {
              title: "Cross-Platform Work",
              color: TOKENS.gold,
              items: [
                "Web application development",
                "Mobile app interface implementation",
                "Payment status and transaction UI",
                "UI built on top of backend systems",
              ],
            },
          ].map((group) => (
            <GlassCard
              key={group.title}
              style={{
                padding: 20,
                background: `${group.color}08`,
                border: `1px solid ${group.color}18`,
              }}
            >
              <div className="panel-label" style={{ color: group.color }}>
                {group.title}
              </div>
              {group.items.map((item) => (
                <div key={item} className="list-row">
                  <span style={{ color: group.color }}>▶</span>
                  <span>{item}</span>
                </div>
              ))}
            </GlassCard>
          ))}
        </div>
      </Shell>
    </Section>
  );
}

function QAAutomation({ isTablet, isMobile }) {

  return (
    <Section id="qa">
      <Shell>
        <SectionTitle
          tag="07 · QA Automation"
          title="QA Automation Framework"
          sub="Production test infrastructure for validating wallet transactions, browser journeys, and third-party integrations at scale."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "1.05fr 0.95fr",
            gap: 18,
          }}
        >
          <GlassCard style={{ padding: 22 }}>
            <div className="panel-label" style={{ color: TOKENS.green }}>
              PRODUCTION TEST INFRASTRUCTURE
            </div>
            <div
              style={{
                color: TOKENS.text,
                fontSize: isMobile ? 24 : 30,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                marginBottom: 12,
              }}
            >
              A full-scale QA automation framework for end-to-end testing.
            </div>
            <p
              style={{
                margin: 0,
                color: TOKENS.soft,
                fontSize: 14,
                lineHeight: 1.8,
                maxWidth: 620,
              }}
            >
              This work focused on making transaction-heavy product flows more
              reliable through repeatable automation, broader browser coverage, and
              clearer visibility into execution results.
            </p>
          </GlassCard>

          <GlassCard style={{ padding: 20 }}>
            <div className="panel-label" style={{ color: TOKENS.green }}>
              KEY FEATURES
            </div>
            {[
              "Implemented browser automation using Selenium and Python",
              "Supported multi-browser and multi-language test scenarios",
              "Built Flask-based monitoring dashboard for execution tracking",
            ].map((item) => (
              <div key={item} className="list-row">
                <span style={{ color: TOKENS.green }}>▶</span>
                <span>{item}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </Shell>
    </Section>
  );
}

function Monitoring({ isTablet, isMobile }) {
  const monitoringGallery = [
    {
      title: "Alert Workflows",
      detail:
        "Telegram dispatches, health warnings, and automated notifications.",
      image: monitorTelegramImg,
    },
    {
      title: "OCPP Message Tracing",
      detail:
        "Backend tracking of OCPP communication, sessions, and charger interactions.",
      image: evOcppImg,
    },
  ];
  return (
    <Section id="monitoring">
      <Shell>
        <SectionTitle
          tag="08 · Monitoring & Alerting"
          title="Realtime Production Monitoring"
          sub="Telegram-integrated alerting, live log streaming, and automated fault detection across connected devices."
        />
        <ProjectCarousel
          title="Monitoring screens, alert flows, and production support tooling."
          subtitle="Ideal for system consoles, alert screenshots, incident timelines, and operations snapshots."
          items={monitoringGallery}
          accent={TOKENS.red}
          isMobile={isMobile}
          height={isMobile ? 240 : 340}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "1.3fr 0.9fr",
            gap: 18,
          }}
        >
          <GlassCard
            style={{
              padding: 20,
              background: "rgba(255,125,125,0.08)",
              border: "1px solid rgba(255,125,125,0.16)",
            }}
          >
            <div className="panel-label" style={{ color: TOKENS.red }}>
              TELEGRAM ALERTS
            </div>
            {[
              "Charger offline notifications",
              "Fault detection dispatches",
              "Revenue anomaly alerts",
              "Server health warnings",
              "OCPP error tracking",
              "Device disconnection events",
            ].map((item) => (
              <div key={item} className="list-row">
                <span style={{ color: TOKENS.red }}>▶</span>
                <span>{item}</span>
              </div>
            ))}
          </GlassCard>
          <GlassCard style={{ padding: 20 }}>
            <div className="panel-label">SYSTEM DIAGNOSTICS</div>
            {[
              "Live log streaming",
              "System event classification",
              "Fault root-cause tracking",
              "Device health telemetry",
              "Performance metrics pipeline",
            ].map((item) => (
              <div key={item} className="list-row">
                <span style={{ color: TOKENS.cyan }}>▶</span>
                <span>{item}</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </Shell>
    </Section>
  );
}

function TechStack({ isTablet, isMobile }) {
  return (
    <Section id="stack">
      <Shell>
        <SectionTitle
          tag="09 · Stack"
          title="Technologies I Work With"
          sub="Frontend, backend, infrastructure, and device communication technologies used across production systems."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : "repeat(4, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          {STACK.map((item) => (
            <GlassCard
              key={item.name}
              style={{ padding: 18, background: "rgba(255,255,255,0.03)" }}
            >
              <div
                style={{
                  color: TOKENS.text,
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {item.name}
              </div>
              <div style={{ color: TOKENS.soft, fontSize: 12 }}>
                {item.group}
              </div>
            </GlassCard>
          ))}
        </div>
      </Shell>
    </Section>
  );
}

function Contact({ isMobile }) {
  const links = [
    {
      label: "Email",
      href: "mailto:waiyan0502@gmail.com",
      color: TOKENS.cyan,
      desc: "waiyan0502@gmail.com",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/60169780801",
      color: TOKENS.green,
      desc: "+6016 978 0801",
    },
  ];

  return (
    <Section id="contact" style={{ paddingBottom: 48 }}>
      <Shell>
        <GlassCard style={{ padding: isMobile ? 22 : 32, textAlign: "center" }}>
        <SectionTitle
          tag="10 · Contact"
          title="Open to Opportunities"
          sub="Actively seeking full-time roles in EV infrastructure, IoT engineering, cloud systems, or backend platform engineering. Based in Malaysia and open to remote work."
        />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : "repeat(2, minmax(0, 1fr))",
              gap: 12,
            }}
          >
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                style={{
                  textDecoration: "none",
                  textAlign: "left",
                  padding: "18px 18px 16px",
                  borderRadius: 18,
                  background: `${item.color}10`,
                  border: `1px solid ${item.color}20`,
                }}
              >
                <div
                  style={{
                    color: item.color,
                    fontSize: 15,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ color: TOKENS.soft, fontSize: 13 }}>
                  {item.desc}
                </div>
              </a>
            ))}
          </div>
        </GlassCard>
      </Shell>
    </Section>
  );
}

export default function App() {
  const { isTablet, isMobile } = useViewport();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(103,232,249,0.08), transparent 26%), linear-gradient(180deg, #04111f 0%, #071523 50%, #04111f 100%)",
        color: TOKENS.text,
        fontFamily: "'Sora', 'DM Sans', sans-serif",
      }}
    >
      <Nav isMobile={isMobile} />
      <Hero isTablet={isTablet} isMobile={isMobile} />
      <About isTablet={isTablet} isMobile={isMobile} />
      <EVCharging isTablet={isTablet} isMobile={isMobile} />
      <IoTSystems isMobile={isMobile} />
      <Architecture isTablet={isTablet} isMobile={isMobile} />
      <CloudInfra isTablet={isTablet} isMobile={isMobile} />
      <WebApps isTablet={isTablet} isMobile={isMobile} />
      <QAAutomation isTablet={isTablet} isMobile={isMobile} />
      <Monitoring isTablet={isTablet} isMobile={isMobile} />
      <TechStack isTablet={isTablet} isMobile={isMobile} />
      <Contact isMobile={isMobile} />
    </div>
  );
}
