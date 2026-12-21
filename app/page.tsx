import Link from "next/link";
import { WorkCard } from "./components/WorkCard";
import { FooterLinks } from "./components/FooterLinks";
import { Logo } from "./components/Logo";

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
    slug: "ai-summaries-review",
    title: "AI Summaries Review",
    description: "Bringing AI-powered email intelligence to the surface — designing for trust and relevance.",
    tags: ["AI", "Mail Intelligence", "Growth"],
    year: "2026",
  },
  {
    slug: "search-by-sender",
    title: "Search by Sender",
    description: "A new search behavior that lets users find emails by who sent them and the experiments that proved it out.",
    tags: ["Search", "Experiment", "Growth"],
    year: "2024",
  },
  {
    slug: "menu-clarity",
    title: "Menu Clarity / Orbit",
    description: "Redesigning Yahoo Mail's navigation as part of a full product redesign and proving it worked with data.",
    tags: ["Systems", "Navigation", "Experiment"],
    year: "2023",
  },
  {
    slug: "new-user-onboarding",
    title: "New User Onboarding",
    description: "Redesigning Yahoo Mail's first-run experience so new users set up an inbox worth coming back to.",
    tags: ["Growth", "Onboarding", "Experiment"],
    year: "2023",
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
        
        margin: "0 auto",
        padding: "1.5rem var(--page-pad)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <Logo />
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

      {/* Hero */}
      <section style={{  margin: "0 auto", padding: "5rem var(--page-pad) 4rem" }}>
        <p style={{
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: "1.5rem",
        }}>
          Product Designer II · Yahoo Mail · Washington, DC area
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
          fontWeight: 400,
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
      <section id="work" style={{  margin: "0 auto", padding: "4rem var(--page-pad) 20rem" }}>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "2rem" }}>
          {WORK.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        
        margin: "0 auto",
        padding: "4rem var(--page-pad)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 13,
        color: "var(--muted)",
      }}>
        <span>IB Sobayo · Product Designer II · {new Date().getFullYear()}</span>
        <FooterLinks />
      </footer>
    </div>
  );
}
