import Link from "next/link";
import { notFound } from "next/navigation";

// Case study data swap these out with real content as you write
const CASE_STUDIES: Record<string, CaseStudy> = {
  "search-by-sender": {
    title: "Search by Sender",
    description: "A new search behavior that lets users find emails by who sent them and the experiments that proved it out.",
    role: "Lead Product Designer",
    timeline: "2024",
    tags: ["Search", "Experiment", "Growth"],
    stats: [
      { label: "Search success rate", value: "+0.58%" },
      { label: "Successful searches", value: "+4.95%" },
      { label: "Search ad clicks", value: "+5.0%" },
    ],
    sections: [
      {
        number: "01",
        title: "Context",
        body: "Search is the power move in Yahoo Mail. When users know what they're looking for, search is the fastest path but sender-based search, the most common intent, had no dedicated experience. Users typed a name and got a wall of results with no way to orient.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "Users searching by sender had to rely on workarounds: typing a name, manually scanning results, repeating searches with different spellings. Search felt broken for this job. The business problem: failed searches don't surface ads.",
      },
      {
        number: "03",
        title: "My Role",
        body: "Lead designer on the search surface. I owned the end-to-end experience from autocomplete through results, working across the Mail Intelligence team, Ads, and Core XP. I drove the design strategy and ran the experiment.",
      },
      {
        number: "04",
        title: "Discovery",
        body: "Query analysis showed sender was the #1 search intent by volume. Usability sessions revealed users failing searches repeatedly they didn't know to use the 'from:' operator, and results weren't grouped by sender. We had a clear gap between intent and experience.",
      },
      {
        number: "05",
        title: "Early Directions",
        body: "Three approaches explored: (1) autocomplete chip that resolves sender identity inline, (2) a dedicated sender profile page as a separate surface, (3) a hybrid chip in autocomplete that expands into a sender view. Each had different eng cost and discovery tradeoffs.",
      },
      {
        number: "07",
        title: "The Hypothesis",
        body: "If we surface sender identity as a resolved chip in autocomplete, users will complete sender searches faster and engage more with results because we're matching the mental model they already have (I'm looking for emails from this person, not emails containing this name).",
      },
      {
        number: "08",
        title: "Design Decisions",
        body: "We went with the autocomplete chip approach. Key calls: how to handle ambiguous names (multiple contacts with similar names), how to surface the sender's email domain for disambiguation, and where to place the sponsored result within sender-scoped results without breaking the trust model.",
      },
      {
        number: "09",
        title: "The Solution",
        body: "Entry point → autocomplete resolves sender identity → scoped results view → sender profile surface. The experience narrows as the user commits: from open query to identified sender to their full email history.",
      },
      {
        number: "10",
        title: "Impact",
        body: "+0.58% search success rate · +4.95% successful searches · +5.0% search ad clicks. The ad click lift was a surprise scoped results created a higher-intent context for sponsored content.",
      },
      {
        number: "11",
        title: "Reflection",
        body: "The experiment revealed something we didn't expect: users who used sender search were significantly more likely to compose a new email to that sender in the same session. The feature unlocked a behaviour we hadn't designed for.",
      },
    ],
  },
  "menu-clarity": {
    title: "Menu Clarity / Orbit",
    description: "Redesigning Yahoo Mail's navigation as part of a full product redesign and proving it worked with data.",
    role: "Lead Product Designer",
    timeline: "2023",
    tags: ["Systems", "Navigation", "Experiment"],
    stats: [
      { label: "Folder open rate", value: "+5.83%" },
      { label: "Menu clarity improvement", value: "+1.74pp" },
    ],
    sections: [
      {
        number: "01",
        title: "Context",
        body: "Orbit was Yahoo Mail's first full product redesign in years. Navigation is the spine get it wrong and everything downstream suffers. The existing nav had accumulated years of additions without a coherent model.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "Users couldn't find folders, settings, or key features reliably. The nav felt like a junk drawer: no hierarchy, inconsistent labeling, icons without labels in some places and redundant text in others. Power users had workarounds. New users were lost.",
      },
      {
        number: "03",
        title: "My Role",
        body: "I owned the navigation redesign within the Orbit system effort from IA restructuring through to shipped components and the experiment that validated the changes.",
      },
      {
        number: "04",
        title: "Discovery",
        body: "Tree testing identified where users expected things to live vs. where they were. Click maps showed 40%+ of users never reaching the bottom third of the nav. Qualitative interviews surfaced the same frustration repeatedly: 'I know it's in there somewhere.'",
      },
      {
        number: "05",
        title: "Early Directions",
        body: "Explored flat vs. nested structures, icon-only vs. fully labeled, and progressive disclosure models. Each direction had a different tradeoff: flat was cleaner but collapsed important distinctions; progressive disclosure tested well on mobile but added friction on desktop.",
      },
      {
        number: "06",
        title: "The Pivot",
        body: "Tree testing killed our first preferred direction the flat model that looked cleanest in Figma performed worst when users had real tasks. We went back to the IA and restructured around jobs-to-be-done rather than product architecture.",
      },
      {
        number: "08",
        title: "Design Decisions",
        body: "Kept labels alongside icons throughout (tree testing data made this non-negotiable). Introduced a clear hierarchy: primary actions at the top, folders in the middle, settings and account at the bottom. Removed three items that data showed were never used.",
      },
      {
        number: "09",
        title: "The Solution",
        body: "A restructured nav with consistent labeling, clear hierarchy, and a progressive disclosure pattern for power-user folder lists. Shipped as part of Orbit with a full component documentation for the design system.",
      },
      {
        number: "10",
        title: "Impact",
        body: "+5.83% folder open rate · +1.74pp menu clarity improvement measured in post-ship survey. The folder open rate lift was the clearest signal: users were now finding and using parts of the product they'd given up on before.",
      },
      {
        number: "11",
        title: "Reflection",
        body: "The tree test humbling was valuable. The direction that looked best in static mockups failed under real task conditions. That gap between visual clarity and navigational clarity taught me to test IA early before the design gets too attached.",
      },
    ],
  },
  "new-user-onboarding": {
    title: "New User Onboarding",
    description: "Designing a first-run experience for Yahoo Mail that increases activation and long-term retention.",
    role: "Lead Product Designer",
    timeline: "2024",
    tags: ["Growth", "Onboarding", "Experiment"],
    stats: [],
    sections: [
      {
        number: "01",
        title: "Context",
        body: "Yahoo Mail has tens of millions of users. Even a small improvement in new user activation compounds significantly at scale. Onboarding is a growth lever not just a UX nicety.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "New users weren't discovering key features in their first session. Drop-off was significant before users reached the moments that make Mail sticky. They'd sign up, open the inbox, and leave without understanding what made Yahoo Mail different.",
      },
    ],
  },
  "ai-summaries-review": {
    title: "AI Summaries Review",
    description: "Rethinking how Yahoo Mail surfaces AI features moving from default-on to user-consented, and from automatic to on-demand.",
    role: "Lead Product Designer",
    timeline: "2025",
    tags: ["AI", "Mail Intelligence", "Growth"],
    stats: [],
    heroImage: {
      src: "/images/ai-summaries/hero.png",
      alt: "Yahoo Mail AI Summaries Review",
    },
    intro: "Yahoo Mail had AI summaries on by default across inbox list, message read, and catch-up. This project rethought that model entirely — not by removing AI, but by giving users control over when and how it shows up.",
    summary: {
      description: "Yahoo Mail had AI summaries on by default across three surfaces — inbox list, message read, and catch-up — for 48 million daily users. I led the end-to-end design to move from a default-on model to user-consented AI: opt-out for inbox list, on-demand for message read. The work spanned web and mobile, included an onboarding animation I prototyped using Claude Code, and is currently in experiment.",
      meta: [
        { label: "Platform", value: "Web, iOS, Android, Mobile Web" },
        { label: "Role", value: "Product Designer" },
        { label: "Year", value: "2026" },
      ],
    },
    sections: [
      {
        title: "Context",
        content: [
          {
            type: "text",
            body: "Yahoo Mail serves about 48 million daily active users across desktop, iOS, Android, and mobile web. The AI Summaries Review looked at three surfaces where AI had been built into the product: summaries replacing subject lines and snippets in the inbox list, automatic TLDR cards and actionable next steps when opening a message, and contextual actions for high-signal emails like packages, orders, travel, and bills. All three ran on a shared model — a fine-tuned Qwen3 1.7B — which meant cost and quality were impossible to separate.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/inbox-list-web.png",
            alt: "Yahoo Mail web inbox list with AI summaries active",
            caption: "Web inbox list with AI summaries on — the before state.",
          },
        ],
      },
      {
        title: "The Problem",
        content: [
          {
            type: "text",
            body: "Every feature was on by default. Users were getting AI summaries in their inbox, automatic TLDRs when they opened a message, AI-generated next steps — none of it asked for. This landed in a moment of real AI fatigue. AI is everywhere right now, and users are increasingly skeptical of it. Having it show up uninvited in their inbox, replacing the actual email content they were used to seeing, didn't help. The inaccuracies made things worse — a school principal contacted Customer Care about a misleading summary, a user flagged a badly wrong summary on a sensitive email. But the skepticism ran deeper than the errors. On the business side, running AI inference at this scale for every user on every email by default was expensive. The cost and the user trust problem were pointing at the same thing: this shouldn't be on for everyone, all the time, without asking.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/message-read-before.png",
            alt: "Message read view with automatic TLDR card showing",
            caption: "Automatic TLDR on message read — the default state before this project.",
          },
        ],
      },
      {
        title: "Discovery",
        content: [
          {
            type: "text",
            body: "The brief came with a cost mandate attached. AI inference at this scale was expensive, and running it for every user on every email by default was hard to justify. But the user signal we already had pointed the same direction — people wanted a say in whether AI appeared in their inbox. Earlier experiment data showed AI summaries had driven a 14.56% increase in message open rates, so the feature had real value. The problem was never the AI itself. It was the imposition. Both problems had the same answer: make it something users choose.",
          },
        ],
      },
      {
        title: "The Hypothesis",
        content: [
          {
            type: "text",
            body: "If we move inbox list summaries to opt-out and message read to on-demand, users who want AI will find it and use it more intentionally, and users who don't will stop encountering it by surprise. The bet was that consented engagement would be higher quality than passive exposure, and that reducing inference volume would free up cost without meaningfully reducing value. After a user taps Summarize twice, surface an opt-in to enable automatic summaries — turning repeated use into a real preference signal rather than an assumed one.",
          },
        ],
      },
      {
        title: "Design Decisions",
        content: [
          {
            type: "subheading",
            text: "Finding the right home for Summarize",
          },
          {
            type: "text",
            body: "Where to put the Summarize button took real exploration. We tried below the subject line, in the action bar, and in the message header alongside the sender row. Below the subject line felt right in isolation — but it competed visually with the Visit site button already living in the message header. Consolidating everything into the message header solved it: Summarize, contextual actions like Check in or View bill, and Visit site all sit in one row. One place to look for everything the email can do.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/button-placement-explorations.png",
            alt: "Button placement explorations — below subject line vs message header",
            caption: "Three placements explored. Message header won.",
          },
          {
            type: "subheading",
            text: "Designing for the right pane",
          },
          {
            type: "text",
            body: "That header row introduced its own edge case. In the right pane preview — the compressed reading view when the inbox list and message are shown side by side — there isn't enough horizontal space to keep everything on one line. Rather than truncating or hiding buttons, the header reflows: contextual actions wrap to a second row, with Visit site sitting below. It looks intentional because the grouping logic stays intact. The buttons just stack instead of spreading.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/right-pane-preview.png",
            alt: "Right pane preview showing wrapped message header at smaller width",
            caption: "Same buttons, different layout. Grouping stays intact.",
          },
          {
            type: "subheading",
            text: "Earning the opt-in",
          },
          {
            type: "text",
            body: "The onboarding moment needed to earn the opt-in, not just ask for it. A headline and a button isn't enough — users had just had AI summaries turned off, and \"Turn on message summaries?\" means nothing without showing what it actually does. So the onboarding card animates through a real email: subject line first, then a shimmer transition into the summary text. On mobile it's a bottom sheet. On web it's a full-width banner at the top of the inbox.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/onboarding-web.png",
            alt: "Web onboarding banner with before/after animation",
            caption: "Web onboarding banner — value demonstrated, not described.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/onboarding-mobile.png",
            alt: "Mobile onboarding bottom sheet",
            caption: "Mobile bottom sheet — same idea, adapted to the surface.",
          },
          {
            type: "subheading",
            text: "Prototyping with Claude Code",
          },
          {
            type: "text",
            body: "I built the onboarding animation using Claude Code in a Next.js file before engineering had started building. That let us see it move, test whether it communicated the right thing, and iterate on the motion — all before it became an engineering problem.",
          },
          {
            type: "video",
            src: "/videos/ai-summaries/onboarding-prototype.mp4",
            caption: "The prototype I built in Claude Code — shimmer transition from subject line to summary.",
          },
        ],
      },
      {
        title: "The Solution",
        content: [
          {
            type: "text",
            body: "Four surfaces, two platforms. Web and mobile inbox list: standard subject lines and snippets restored as default, with an onboarding entry point for new users. Web and mobile message read: a Summarize button in the message header loads the TLDR card on demand, sitting alongside contextual actions and the sender's primary CTA. After two taps, users are offered the option to enable automatic summaries going forward.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/solution-web-inbox.png",
            alt: "Web inbox list — default state with summaries off",
            caption: "Web inbox — summaries off by default, standard snippets restored.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/solution-web-message-read.png",
            alt: "Web message read with Summarize button in message header",
            caption: "Web message read — Summarize lives in the message header.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/solution-mobile-inbox.png",
            alt: "Mobile inbox list",
            caption: "Mobile inbox — same opt-out model.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/solution-mobile-message-read.png",
            alt: "Mobile message read with Summarize button",
            caption: "Mobile message read — on-demand, same pattern as web.",
          },
        ],
      },
      {
        title: "Reflection",
        content: [
          {
            type: "text",
            body: "The cost mandate and the user trust problem aligned perfectly, which made stakeholder buy-in easier than expected. The harder design work was recognizing that inbox list and message read needed different models — a single toggle seemed right until we looked closely at what each surface was actually doing. The two-tap opt-in path is the detail I keep coming back to. It lets a user discover the feature through use rather than asking them to make a decision before they know if they want it. At 48 million daily users, designing AI features is really designing for trust. The feature only earns its place if people feel like it's working for them.",
          },
        ],
      },
    ],
  },
};

type ContentBlock =
  | { type: "text"; body: string }
  | { type: "image"; src: string; alt: string; caption?: string; size?: "full" | "contained" }
  | { type: "video"; src: string; caption?: string }
  | { type: "subheading"; text: string };
type Section = { number?: string; title: string; body?: string; content?: ContentBlock[] };
type Stat = { label: string; value: string };
type Summary = { description: string; meta: { label: string; value: string }[] };
type CaseStudy = {
  title: string;
  description: string;
  role: string;
  timeline: string;
  tags: string[];
  stats: Stat[];
  summary?: Summary;
  heroImage?: { src: string; alt: string };
  intro?: string;
  sections: Section[];
};

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES[slug];
  if (!cs) notFound();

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
        borderBottom: "1px solid var(--border)",
      }}>
        <Link href="/" style={{ fontSize: 15, fontWeight: 500, letterSpacing: "0.03em", textDecoration: "none", color: "var(--text)" }}>
          IB Sobayo
        </Link>
        <Link href="/#work" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "none", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          ← Work
        </Link>
      </nav>

      {/* Case study header */}
      <header style={{ maxWidth: 860, margin: "0 auto", padding: "4rem 2rem 3rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {cs.tags.map(tag => (
            <span key={tag} style={{
              fontSize: 11,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              color: "var(--muted)",
              border: "1px solid var(--border)",
              padding: "2px 8px",
              borderRadius: 2,
            }}>{tag}</span>
          ))}
        </div>

        <h1 className="font-display" style={{
          fontSize: "clamp(2.5rem, 7vw, 5rem)",
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          marginBottom: "1.5rem",
          maxWidth: 700,
        }}>
          {cs.title}
        </h1>

        {cs.summary ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4rem", alignItems: "start", marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.7, fontWeight: 300 }}>
              {cs.summary.description}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", minWidth: 200 }}>
              {cs.summary.meta.map(m => (
                <div key={m.label}>
                  <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>{m.label}</p>
                  <p style={{ fontSize: 14 }}>{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <p style={{ fontSize: "1.1rem", color: "var(--muted)", lineHeight: 1.6, maxWidth: 540, fontWeight: 300, marginBottom: "2.5rem" }}>
              {cs.description}
            </p>
            <div style={{
              display: "flex",
              gap: "3rem",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              padding: "1.25rem 0",
              flexWrap: "wrap",
            }}>
              <div>
                <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>Role</p>
                <p style={{ fontSize: 14 }}>{cs.role}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>Year</p>
                <p style={{ fontSize: 14 }}>{cs.timeline}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>Company</p>
                <p style={{ fontSize: 14 }}>Yahoo Mail</p>
              </div>
              {cs.stats.map(s => (
                <div key={s.label}>
                  <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>{s.label}</p>
                  <p style={{ fontSize: 14, color: "var(--accent)", fontWeight: 500 }}>{s.value}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </header>

      {/* Hero image */}
      {cs.heroImage && (
        <div style={{ width: "100vw", position: "relative", left: "50%", transform: "translateX(-50%)", marginBottom: "3rem" }}>
          <img src={cs.heroImage.src} alt={cs.heroImage.alt} style={{ width: "100%", display: "block", background: "var(--border)" }} />
        </div>
      )}

      {/* Intro */}
      {cs.intro && (
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 2rem" }}>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 600, fontWeight: 300, color: "var(--muted)", marginBottom: "4rem" }}>
            {cs.intro}
          </p>
        </div>
      )}

      {/* Case study body */}
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "0 2rem 6rem" }}>
        {cs.sections.map((section, i) => (
          <section key={i} style={{
            padding: "5rem 0",
            borderTop: i === 0 ? undefined : "1px solid var(--border)",
          }}>
            {section.number && (
              <div className="section-number" style={{ marginBottom: "1rem" }}>{section.number}</div>
            )}
            <div>
              <h2 style={{
                fontSize: "1.5rem",
                fontWeight: 400,
                marginBottom: "1.25rem",
                letterSpacing: "-0.01em",
              }}>
                {section.title}
              </h2>
              {section.body && (
                <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--muted)", maxWidth: "100%" }}>
                  {section.body}
                </p>
              )}
              {section.content && section.content.map((block, j) => {
                if (block.type === "subheading") return (
                  <h3 key={j} style={{ fontSize: "0.95rem", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--text)", marginTop: j === 0 ? 0 : "2.5rem", marginBottom: "0.75rem" }}>
                    {block.text}
                  </h3>
                );
                if (block.type === "text") return (
                  <p key={j} style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--muted)", maxWidth: "100%", marginTop: j === 0 ? 0 : "1.25rem" }}>
                    {block.body}
                  </p>
                );
                if (block.type === "image") {
                  const isFull = block.size === "full";
                  return (
                    <figure key={j} style={{ marginTop: "2rem", marginBottom: 0, ...(isFull ? { width: "100vw", position: "relative", left: "50%", transform: "translateX(-50%)" } : {}) }}>
                      <img src={block.src} alt={block.alt} style={{ width: "100%", display: "block", background: "var(--border)", ...(isFull ? {} : { borderRadius: 4 }) }} />
                      {block.caption && (
                        <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", ...(isFull ? { maxWidth: 860, margin: "0.5rem auto 0", padding: "0 2rem" } : {}) }}>{block.caption}</figcaption>
                      )}
                    </figure>
                  );
                }
                if (block.type === "video") return (
                  <figure key={j} style={{ marginTop: "2rem", marginBottom: 0 }}>
                    <video src={block.src} controls style={{ width: "100%", borderRadius: 4, display: "block", background: "var(--border)" }} />
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                return null;
              })}
            </div>
          </section>
        ))}
      </main>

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
        <Link href="/#work" style={{ color: "var(--muted)", textDecoration: "none" }}>← Back to work</Link>
      </footer>
    </div>
  );
}

export function generateStaticParams() {
  return [
    { slug: "new-user-onboarding" },
    { slug: "search-by-sender" },
    { slug: "menu-clarity" },
    { slug: "ai-summaries-review" },
  ];
}
