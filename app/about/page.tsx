import type { Metadata } from "next";
import Link from "next/link";
import { FooterLinks } from "../components/FooterLinks";

export const metadata: Metadata = {
  title: "About · IB Sobayo",
  description: "Product Designer II at Yahoo Mail, based in the Washington, DC area.",
};

// Draft copy written from IB's resume. Edit freely.
const PARAGRAPHS = [
  "I'm a product designer at Yahoo Mail, where I've spent the last four years designing for an inbox used by millions of people every day.",
  "Lately most of my work sits where AI meets everyday tools: figuring out when people trust a machine-written summary, what it costs to show one, and how to make a new feature feel useful instead of noisy. On AI Summaries, that meant cutting summary volume by 84% with no drop in engagement.",
  "I care a lot about accessibility and inclusive design. It's where I started, with an accessibility audit during my design internship, and it still shapes how I review my own work.",
  "I have a master's in Human Centered Design & Engineering, and I'm based in the Washington, DC area.",
];

const linkStyle = {
  fontSize: 14,
  color: "var(--muted)",
  textDecoration: "none",
  letterSpacing: "0.02em",
} as const;

export default function About() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <header>
        <nav
          aria-label="Main"
          style={{
            margin: "0 auto",
            padding: "1.5rem var(--page-pad)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link href="/" style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.03em", textDecoration: "none", color: "var(--text)" }}>
            IB Sobayo
          </Link>
          <div style={{ display: "flex", gap: "2rem" }}>
            <Link href="/#work" style={linkStyle}>Work</Link>
            <Link href="/about" aria-current="page" style={{ ...linkStyle, color: "var(--text)", textDecoration: "underline", textUnderlineOffset: 4 }}>
              About
            </Link>
          </div>
        </nav>
      </header>

      <main style={{ margin: "0 auto", padding: "5rem var(--page-pad) 8rem" }}>
        <p style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "1.5rem" }}>
          Product Designer II · Yahoo Mail · Washington, DC area
        </p>
        <h1 style={{ fontSize: "clamp(2.5rem, 7vw, 4.5rem)", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "3rem" }}>
          About
        </h1>
        <div style={{ maxWidth: 600, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {PARAGRAPHS.map((text, i) => (
            <p key={i} style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", lineHeight: 1.65 }}>
              {text}
            </p>
          ))}
        </div>
      </main>

      <footer style={{
        borderTop: "1px solid var(--border)",
        margin: "0 auto",
        padding: "4rem var(--page-pad)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
        fontSize: 13,
        color: "var(--muted)",
      }}>
        <span>IB Sobayo · Product Designer II · {new Date().getFullYear()}</span>
        <FooterLinks />
      </footer>
    </div>
  );
}
