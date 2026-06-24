import Link from "next/link";
import { notFound } from "next/navigation";

// Case study data — swap these out with real content as you write
const CASE_STUDIES: Record<string, CaseStudy> = {
  "search-by-sender": {
    title: "Search by Sender",
    description: "A new search behavior that lets users find emails by who sent them — and the experiments that proved it out.",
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
        body: "Search is the power move in Yahoo Mail. When users know what they're looking for, search is the fastest path — but sender-based search, the most common intent, had no dedicated experience. Users typed a name and got a wall of results with no way to orient.",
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
        body: "Query analysis showed sender was the #1 search intent by volume. Usability sessions revealed users failing searches repeatedly — they didn't know to use the 'from:' operator, and results weren't grouped by sender. We had a clear gap between intent and experience.",
      },
      {
        number: "05",
        title: "Early Directions",
        body: "Three approaches explored: (1) autocomplete chip that resolves sender identity inline, (2) a dedicated sender profile page as a separate surface, (3) a hybrid — chip in autocomplete that expands into a sender view. Each had different eng cost and discovery tradeoffs.",
      },
      {
        number: "07",
        title: "The Hypothesis",
        body: "If we surface sender identity as a resolved chip in autocomplete, users will complete sender searches faster and engage more with results — because we're matching the mental model they already have (I'm looking for emails from this person, not emails containing this name).",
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
        body: "+0.58% search success rate · +4.95% successful searches · +5.0% search ad clicks. The ad click lift was a surprise — scoped results created a higher-intent context for sponsored content.",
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
    description: "Redesigning Yahoo Mail's navigation as part of a full product redesign — and proving it worked with data.",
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
        body: "Orbit was Yahoo Mail's first full product redesign in years. Navigation is the spine — get it wrong and everything downstream suffers. The existing nav had accumulated years of additions without a coherent model.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "Users couldn't find folders, settings, or key features reliably. The nav felt like a junk drawer: no hierarchy, inconsistent labeling, icons without labels in some places and redundant text in others. Power users had workarounds. New users were lost.",
      },
      {
        number: "03",
        title: "My Role",
        body: "I owned the navigation redesign within the Orbit system effort — from IA restructuring through to shipped components and the experiment that validated the changes.",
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
        body: "Tree testing killed our first preferred direction — the flat model that looked cleanest in Figma performed worst when users had real tasks. We went back to the IA and restructured around jobs-to-be-done rather than product architecture.",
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
        body: "The tree test humbling was valuable. The direction that looked best in static mockups failed under real task conditions. That gap between visual clarity and navigational clarity taught me to test IA early — before the design gets too attached.",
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
        body: "Yahoo Mail has tens of millions of users. Even a small improvement in new user activation compounds significantly at scale. Onboarding is a growth lever — not just a UX nicety.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "New users weren't discovering key features in their first session. Drop-off was significant before users reached the moments that make Mail sticky. They'd sign up, open the inbox, and leave without understanding what made Yahoo Mail different.",
      },
    ],
  },
  "smart-features": {
    title: "Smart Features",
    description: "Bringing AI-powered email intelligence to the surface — designing for trust, timing, and relevance.",
    role: "Lead Product Designer",
    timeline: "2025",
    tags: ["AI", "Mail Intelligence", "Growth"],
    stats: [
      { label: "Receipts/packages views", value: "+7.8–9.8%" },
    ],
    sections: [
      {
        number: "01",
        title: "Context",
        body: "Yahoo Mail serves ~48 million daily active users across desktop, iOS, Android, and mobile web. The Smart Features project sits inside a broader Mail Intelligence initiative — using AI to surface what matters inside the inbox without users having to open every email. The features in scope: AI summaries replacing subject lines and snippets in the inbox list, automatic TLDR cards and actionable next steps on message read, and quick-tap actions for high-signal email categories like packages, orders, travel, and bills. All three run on a shared model — a fine-tuned Qwen3 1.7B — which made the cost and quality questions inseparable.",
      },
      {
        number: "02",
        title: "The Problem",
        body: "Every feature was on by default. Users got AI summaries in their inbox list, automatic TLDRs when they opened a message, and AI-generated next steps — all without being asked. Qualitative feedback showed users didn't like not having a choice. Two quality incidents made it concrete: a school principal reported a misleading summary to Customer Care, and a separate user flagged a highly incorrect summary on a sensitive email. The accuracy issues weren't limited to one email category — events, bills, travel, tasks all had their share. At ~48M DAU, any error rate means millions of people encountering a wrong summary. The default opt-in model was eroding trust in features that, when they worked, were genuinely useful.",
      },
      {
        number: "03",
        title: "My Role",
        body: "Lead designer across all three surfaces — inbox list, message read, and Catch-up — on both web and mobile. I owned the end-to-end design strategy and the handoff spec, navigating decisions across Core XP, Mail Intelligence, and engineering. The project touched 11+ stakeholders before a line of code was written.",
      },
      {
        number: "04",
        title: "Discovery",
        body: "The brief came with a cost mandate: AI inference at scale is expensive, and running summaries for every user on every email by default wasn't sustainable. But the user signal we already had pointed in the same direction — people wanted control. Earlier experiment data showed AI summaries drove a +14.56% increase in message open rates, which meant the feature had real value. The problem wasn't the AI. It was the imposition. Both the business problem and the user problem had the same solution: user-consented AI.",
      },
      {
        number: "06",
        title: "The Pivot",
        body: "The initial framing was a single on/off toggle for AI summaries. But as we got deeper into the design, it became clear that inbox list and message read are fundamentally different contexts. In the inbox list, a user is scanning — the summary helps them decide whether to open. In message read, they've already committed — the summary is a convenience, not a gating decision. A single toggle flattened that distinction. We split the model: opt-out for inbox list (users who want summaries can turn them on), on-demand for message read (a 'Summarize' button replaces the automatic TLDR card). Quick Taps and structured extraction cards — packages, orders, bills — stayed on by default. The cuts were surgical.",
      },
      {
        number: "07",
        title: "The Hypothesis",
        body: "If we move inbox list summaries to opt-out and message read to on-demand, users who value AI will still find and use it — and users who don't will no longer have it imposed. Trust improves, inference cost drops, and the feature earns engagement rather than generating it passively. After a user taps 'Summarize' twice, we surface an opt-in to enable automatic summaries for their account — turning repeated use into a durable preference signal.",
      },
      {
        number: "08",
        title: "Design Decisions",
        body: "Inbox list: users are opted out by default. An onboarding moment surfaces the feature for new users with a before/after animation — showing what the inbox looks like with summaries before asking for consent. The animation is the value proposition. Message read: the automatic TLDR card is replaced with a 'Summarize ✦' button below the subject line. One tap, summary appears. The spinning star icon signals AI without labeling it. Two taps triggers an opt-in prompt for users who clearly want automatic summaries. Quick Taps (Check in, View bill, Manage order, Add to calendar) stay on — they're tied to structured email categories, not free-form AI generation, and they perform.",
      },
      {
        number: "09",
        title: "The Solution",
        body: "Four surfaces, two platforms. Mobile inbox list: opt-out toggle in settings, onboarding bottom sheet for new users. Mobile message read: 'Summarize ✦' button that loads the TLDR card on demand, with a two-tap opt-in path. Web inbox list: standard subject lines and snippets restored as default, with contextual Quick Tap actions preserved inline. Web message read: same on-demand summarization pattern as mobile. The AI model — Qwen3 1.7B — is decoupled from actionable next steps as part of this work, so each capability can be managed independently going forward.",
      },
      {
        number: "10",
        title: "Impact",
        body: "+7.8–9.8% increase in receipts and packages views — an early signal that opted-in users engage with smart features more meaningfully than users who had them by default. Full experiment results are ongoing. The reduced inference volume from moving to on-demand also frees budget to run higher-quality models for the features that remain always-on.",
      },
      {
        number: "11",
        title: "Reflection",
        body: "The cost-savings mandate and the user trust problem pointed to exactly the same solution, which made stakeholder alignment unusually smooth. The harder design work was recognizing that inbox list and message read needed different interaction models — a single toggle felt right until we looked closely at what each surface was actually doing for users. The two-tap opt-in path for automatic summaries is the detail I'm most proud of: it turns genuine engagement into consent, rather than asking users to make a decision before they know whether they want the feature. At ~48M DAU, designing AI features means designing for trust. The feature only works if people believe it's working for them.",
      },
    ],
  },
};

type Section = { number: string; title: string; body: string };
type Stat = { label: string; value: string };
type CaseStudy = {
  title: string;
  description: string;
  role: string;
  timeline: string;
  tags: string[];
  stats: Stat[];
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

        <p style={{
          fontSize: "1.1rem",
          color: "var(--muted)",
          lineHeight: 1.6,
          maxWidth: 540,
          fontWeight: 300,
          marginBottom: "2.5rem",
        }}>
          {cs.description}
        </p>

        {/* Meta row */}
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
      </header>

      {/* Case study body */}
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "2rem 2rem 6rem" }}>
        {cs.sections.map((section, i) => (
          <section key={i} style={{
            display: "grid",
            gridTemplateColumns: "8rem 1fr",
            gap: "2rem",
            padding: "4rem 0",
            borderBottom: "1px solid var(--border)",
            alignItems: "start",
          }}>
            <div>
              <div className="section-number">{section.number}</div>
            </div>
            <div>
              <h2 style={{
                fontSize: "1.5rem",
                fontWeight: 400,
                marginBottom: "1.25rem",
                letterSpacing: "-0.01em",
              }}>
                {section.title}
              </h2>
              <p style={{
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--muted)",
                maxWidth: 560,
              }}>
                {section.body}
              </p>
              {/* Image placeholder */}
              <div style={{
                marginTop: "2rem",
                background: "var(--border)",
                borderRadius: 4,
                height: 280,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0.4,
              }}>
                <span style={{ fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--muted)" }}>
                  Image — {section.title}
                </span>
              </div>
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
    { slug: "smart-features" },
  ];
}
