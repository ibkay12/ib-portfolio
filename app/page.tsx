import Link from "next/link";
import { WorkCard } from "./components/WorkCard";

const TICKER_ITEMS = [
  { label: "Folder open rate", stat: "+5.83%" },
  { label: "Search success rate", stat: "+0.58%" },
  { label: "Successful searches", stat: "+4.95%" },
  { label: "Receipt views", stat: "+9.8%" },
  { label: "Compose-to-send rate", stat: "+0.31%" },
  { label: "Menu clarity", stat: "+1.74pp" },
  { label: "Search ad clicks", stat: "+5.0%" },
];

const WORK = [
  {
    slug: "new-user-onboarding",
    title: "New User Onboarding",
    description: "Designing a first-run experience that increases activation and long-term retention.",
    tags: ["Growth", "Onboarding", "Experiment"],
    year: "2024",
  },
  {
    slug: "search-by-sender",
    title: "Search by Sender",
    description: "A new search behavior that lets users find emails by who sent them.",
    tags: ["Search", "Experiment", "Growth"],
    year: "2024",
    stat: "+4.95% successful searches",
  },
  {
    slug: "menu-clarity",
    title: "Menu Clarity / Orbit",
    description: "Redesigning Yahoo Mail's navigation as part of a full product redesign.",
    tags: ["Systems", "Navigation", "Experiment"],
    year: "2023",
    stat: "+5.83% folder open rate",
  },
  {
    slug: "smart-features",
    title: "Smart Features",
    description: "Bringing AI-powered email intelligence to the surface — designing for trust and relevance.",
    tags: ["AI", "Mail Intelligence", "Growth"],
    year: "2025",
  },
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={i} style={{ whiteSpace: "nowrap" }}>
            {item.label}&nbsp;<span className="accent">{item.stat}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "1.5rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{ fontSize: 15, fontWeight: 500, letterSpacing: "0.03em" }}>
          IB Sobayo
        </span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Work", "About"].map((link) => (
            <a
              key={link}
              href={link === "Work" ? "#work" : `/${link.toLowerCase()}`}
              style={{
                fontSize: 14,
                color: "var(--muted)",
                textDecoration: "none",
                letterSpacing: "0.02em",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      <Ticker />

      {/* Hero */}
      <section style={{ maxWidth: 860, margin: "0 auto", padding: "5rem 2rem 4rem" }}>
        <p style={{
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: "1.5rem",
        }}>
          Product Designer II · Yahoo Mail · Seattle
        </p>
        <h1 className="font-display" style={{
          fontSize: "clamp(4rem, 12vw, 9rem)",
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
          marginBottom: "2rem",
        }}>
          IB<br />
          <em>Sobayo</em>
        </h1>
        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          lineHeight: 1.6,
          maxWidth: 540,
          color: "var(--muted)",
          fontWeight: 300,
        }}>
          I design for email products used by millions — bridging the gap between technology,
          behaviour, and the things people actually need from their inbox.
        </p>
        <a
          href="#work"
          style={{
            display: "inline-block",
            marginTop: "2.5rem",
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--text)",
            textDecoration: "none",
            borderBottom: "1px solid var(--text)",
            paddingBottom: 2,
          }}
        >
          View work ↓
        </a>
      </section>

      {/* Work */}
      <section id="work" style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 2rem 6rem" }}>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "2rem" }}>
          {WORK.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        maxWidth: 860,
        margin: "0 auto",
        padding: "2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 13,
        color: "var(--muted)",
      }}>
        <span>IB Sobayo · Product Designer II · {new Date().getFullYear()}</span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["LinkedIn", "Email", "Resume"].map(link => (
            <a key={link} href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>{link}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
