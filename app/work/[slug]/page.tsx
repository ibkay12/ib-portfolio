import Link from "next/link";
import { Instrument_Serif } from "next/font/google";

// Serif for case study titles only; everything else stays Helvetica.
const titleSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap" });
import { notFound } from "next/navigation";
import { MediaFrame, type Crop } from "../../components/MediaFrame";
import { BeforeAfterSlider } from "../../components/BeforeAfterSlider";
import { AnnotatedImage } from "../../components/AnnotatedImage";
import { SectionNav } from "../../components/SectionNav";
import { Logo } from "../../components/Logo";
import { LoopingVideo } from "../../components/LoopingVideo";
import { LottieAnimation, type LottieOverlay } from "../../components/LottieAnimation";

// Case study data swap these out with real content as you write
const CASE_STUDIES: Record<string, CaseStudy> = {
  "search-by-sender": {
    draft: true, // hidden: text came from the June template and is not verified by IB
    // Text only for now: waiting on IB's Figma link for the header and section images.
    // TO CONFIRM WITH IB: sender as the #1 search intent, and the "more likely to
    // compose" finding in the Reflection.
    title: "Search by Sender",
    // Empty, like the other case studies: MY ROLE / THE PROBLEM replace the old header summary.
    description: "",
    role: "Lead Product Designer",
    timeline: "2024",
    tags: ["Search", "Experiment", "Growth"],
    stats: [],
    overview: {
      body: "",
      columns: [
        { label: "My Role", text: "Lead product designer on search. I owned the experience from autocomplete through results, working with the Mail Intelligence, Ads and Core XP teams, and ran the experiment. 2024." },
        { label: "The Problem", text: "Looking for emails from a specific person was the most common search in Yahoo Mail, and it had no dedicated experience. People typed a name and got a wall of results." },
      ],
    },
    navSections: [
      { id: "overview", label: "Introduction" },
      { id: "a-name-is-not-a-keyword", label: "Discovery" },
      { id: "three-ways-to-find-a-person", label: "Exploration" },
      { id: "designing-the-chip", label: "Design Decisions" },
      { id: "from-a-name-to-a-person", label: "The Solution" },
      { id: "results", label: "Results" },
      { id: "reflection", label: "Reflection" },
    ],
    sections: [
      {
        title: "",
        id: "why-this-needed-to-change",
        content: [
          {
            type: "text",
            body: "When people know what they're looking for, search is the fastest way to get there. But searching for a sender meant relying on workarounds: typing a name, scanning the results by hand, then trying again with a different spelling. It was a problem for the business too, because failed searches don't surface ads.",
          },
        ],
      },
      {
        title: "A Name Is Not a Keyword",
        id: "a-name-is-not-a-keyword",
        content: [
          {
            type: "text",
            body: "Query analysis showed that sender was the number one search intent by volume. In usability sessions, we watched people fail the same search repeatedly. They didn't know the \"from:\" operator existed, and results weren't grouped by sender, so nothing on the page helped them recover.",
          },
          {
            type: "text",
            body: "That shaped our hypothesis. People were looking for emails from a person, not emails containing a name. If autocomplete recognized the sender, they would finish their searches faster and engage more with the results.",
          },
        ],
      },
      {
        title: "Three Ways to Find a Person",
        id: "three-ways-to-find-a-person",
        content: [
          {
            type: "text",
            body: "I explored three approaches, each with a different engineering cost and a different chance of being discovered.",
          },
          {
            type: "list",
            items: [
              { lead: "Autocomplete chip:", text: "Resolves the sender's identity inline, as you type." },
              { lead: "Sender profile page:", text: "A separate, dedicated surface for each sender." },
              { lead: "Hybrid:", text: "A chip in autocomplete that expands into a sender view." },
            ],
          },
        ],
      },
      {
        title: "Designing the Chip",
        id: "designing-the-chip",
        content: [
          {
            type: "text",
            body: "We went with the autocomplete chip. Three details mattered most:",
          },
          {
            type: "list",
            items: [
              { lead: "Similar names:", text: "How to handle several contacts who share a name or come close to it." },
              { lead: "Telling senders apart:", text: "How to show the sender's email domain, so people can tell which one they want." },
              { lead: "Sponsored results:", text: "Where to place an ad within one sender's results without breaking trust." },
            ],
          },
        ],
      },
      {
        title: "From a Name to a Person",
        id: "from-a-name-to-a-person",
        content: [
          {
            type: "text",
            body: "The experience narrows as people commit. They start with an open search, autocomplete identifies the sender, and the results show only that sender's emails. From there, they can open the sender's profile and see their full email history.",
          },
        ],
      },
      {
        title: "4.95% More Successful Searches",
        id: "results",
        content: [
          {
            type: "list",
            items: [
              { lead: "+4.95%", text: "successful searches" },
              { lead: "+0.58%", text: "search success rate" },
              { lead: "+5.0%", text: "search ad clicks" },
            ],
          },
          {
            type: "text",
            body: "The lift in ad clicks was a surprise. Results scoped to one sender gave sponsored content a higher-intent context.",
          },
        ],
      },
      {
        title: "A Behavior We Didn't Design For",
        id: "reflection",
        content: [
          {
            type: "text",
            body: "The experiment also showed something we didn't expect. People who used sender search were significantly more likely to write a new email to that sender in the same session. We had designed a faster way to find old emails, and it turned out to be a way to start new ones.",
          },
        ],
      },
    ],
  },
  "menu-clarity": {
    draft: true, // hidden: text came from the June template and is not verified by IB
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
    // Source: IB's 2023 write-up on the old Webflow site. Numbers (+10% CTR,
    // 27% completion) come from there. The resume's "2x completion, 10x
    // opt-ins" may be a later round; reconcile before quoting both.
    title: "New User Onboarding",
    // Empty, like AI Summaries: the intro's MY ROLE / THE PROBLEM replace the old header summary.
    description: "",
    role: "Product Designer",
    timeline: "2023",
    tags: ["Growth", "Onboarding", "Experiment"],
    stats: [],
    heroImage: {
      src: "/images/onboarding/hero.png",
      crop: { x: 0.2188, y: 0.1068, w: 0.5613, h: 0.745, imageRatio: 2400 / 1086 },
      alt: "Yahoo Mail onboarding screen titled 'Personalize your inbox' with an illustration of a person adjusting sliders",
    },
    overview: {
      body: "",
      columns: [
        { label: "My Role", text: "Designed the experience with guidance from lead designers, alongside a content designer, an illustrator, a product manager and engineers across platforms. March to August 2023, in Figma." },
        { label: "The Problem", text: "Yahoo Mail's onboarding for new users was outdated and ineffective, with very low engagement, which pointed to a disconnect between the onboarding and what users actually needed." },
      ],
    },
    navSections: [
      { id: "overview", label: "Introduction" },
      { id: "what-brings-people-back", label: "Discovery" },
      { id: "two-ways-in", label: "Design Decisions" },
      { id: "the-incentive-nobody-wanted", label: "Testing" },
      { id: "leading-with-personalization", label: "Iterations" },
      { id: "results", label: "Results" },
      { id: "reflection", label: "Reflection" },
    ],
    sections: [
      {
        title: "",
        id: "why-this-needed-to-change",
        content: [
          {
            type: "text",
            body: "This project set out to redesign the onboarding experience for new Yahoo Mail users. The goal was to increase engagement and retention by making it easier for people to unlock value from their inbox. At the time, the existing onboarding was outdated and almost nobody engaged with it. That lack of engagement pointed to a disconnect between the onboarding and what users needed, and it was likely holding them back from getting the most out of the product.",
          },
        ],
      },
      {
        title: "What Brings People Back",
        id: "what-brings-people-back",
        content: [
          {
            type: "text",
            body: "We started with a thorough competitive analysis to inform the redesign. We looked at how other platforms onboard new users, where our experience was lacking, and what best practices we could learn from. The goal at this stage was to understand what was missing from our own experience and set a baseline for what our experiment needed to achieve. That gave us the data to shape the design requirements.",
          },
          {
            type: "image",
            src: "/images/onboarding/opportunities.png",
            alt: "Three opportunity areas: value proposition, personalization, and the blank slate, each with how-might-we questions and ideas",
            caption: "Three opportunities: show what makes the inbox different, let people make it theirs, and get content into a blank inbox.",
          },
          {
            type: "text",
            body: "From that research, we knew the new onboarding had to solve two problems to feel valuable: help people quickly personalize their inbox, and convince them to do the key tasks that would set them up to use their new email well.",
          },
          {
            type: "text",
            body: "For the second problem, we looked at which tasks correlated with retention. People were much more likely to come back if they received new emails in their first week, and two actions drove that: adding another email account and importing contacts. Turning on notifications made sure they didn't miss those emails. And we knew from anecdotal research that personalization is an important driver of retention on its own.",
          },
        ],
      },
      {
        title: "Two Ways In",
        id: "two-ways-in",
        content: [
          {
            type: "text",
            body: "Those insights led to two major design decisions: a one-time personalization flow when someone first signs up, and a sticky onboarding card in the inbox with the core tasks that drive retention, so people can finish setting up on their own time.",
          },
          {
            type: "image",
            src: "/images/onboarding/v1-personalization.png",
            alt: "First version of the personalization flow: appearance and color, layout and text size, notification preferences, then a welcome screen",
            caption: "The first one-time personalization flow.",
          },
          {
            type: "image",
            src: "/images/onboarding/v1-incentive.png",
            alt: "Early sticky onboarding card offering three months of Yahoo Mail Plus ad-free for completing four setup tasks",
            caption: "The first sticky card, built around an ad-free incentive.",
          },
        ],
      },
      {
        title: "The Incentive Nobody Wanted",
        id: "the-incentive-nobody-wanted",
        content: [
          {
            type: "text",
            body: "With a baseline in place, we tested the early designs with users to validate our decisions and see how people responded to a new experience. We ran unmoderated sessions with mid-fidelity prototypes, asking participants to walk through the onboarding steps and give feedback at different points along the way.",
          },
          {
            type: "text",
            body: "The team also had a hypothesis: that an incentive like an ad-free experience would motivate people to complete every step. We tested that too.",
          },
          {
            type: "text",
            body: "Participants responded well to both the one-time flow and the sticky tasks. The top feedback was that personalization was still a nice-to-have, but a quick and easy way to make the inbox theirs. How engaged people were depended a lot on why they'd created the account. The incentive didn't work, though: participants didn't find the benefit worth completing every step for.",
          },
        ],
      },
      {
        title: "Leading With Personalization",
        id: "leading-with-personalization",
        content: [
          {
            type: "text",
            body: "We took those findings and redesigned the experience to focus on the benefits of personalization instead. I worked with a content designer to better frame the copy in the flow, and iterated on the visuals so they felt like part of the inbox. That meant modernizing some elements of our design system without making the experience feel drastically different from what people knew.",
          },
          {
            type: "image-row",
            images: [
              { src: "/images/onboarding/final-look.png", crop: { x: 0.0242, y: 0.0352, w: 0.9513, h: 0.9244, imageRatio: 2400 / 1561 }, alt: "Final onboarding step 'Create your look' with light, medium and dark appearance options and theme colors", label: "Create your look" },
              { src: "/images/onboarding/final-notifications.png", crop: { x: 0.0242, y: 0.0352, w: 0.9513, h: 0.9244, imageRatio: 2400 / 1561 }, alt: "Final onboarding step 'Set notification preferences' with a desktop notifications toggle", label: "Notifications" },
              { src: "/images/onboarding/final-welcome.png", crop: { x: 0.0242, y: 0.0352, w: 0.9513, h: 0.9244, imageRatio: 2400 / 1561 }, alt: "Final onboarding screen 'Welcome to Yahoo Mail: your new inbox is ready'", label: "Welcome" },
            ],
            stack: true, // one screen per row (per IB)
            caption: "The final personalization flow, shown right after sign-up.",
          },
          {
            type: "image",
            src: "/images/onboarding/sticky-onboarding.png",
            crop: { x: 0.0242, y: 0.0352, w: 0.9513, h: 0.9244, imageRatio: 2400 / 1561 },
            alt: "Yahoo Mail inbox with a 'Welcome to your inbox' card listing four setup steps: choose your look, turn on notifications, sync your contacts, add another account",
            caption: "The sticky card in the inbox: four steps, and you can finish later.",
          },
          {
            type: "image",
            src: "/images/onboarding/final-flow.png",
            alt: "Final personalization flow on a spec board: personalize your inbox, create your look, style your inbox with list, right or bottom layout and large text size, notification preferences, and the welcome screen",
            caption: "The full personalization flow, including layout and large text size.",
          },
          {
            type: "image",
            src: "/images/onboarding/specs-steps.png",
            alt: "Specs for each sticky task: create your look, style your inbox, import contacts from Yahoo, Gmail, Outlook or AOL, add a mailbox, browser-specific help when notifications are blocked in Chrome, Safari and Firefox, and preview thumbnails",
            caption: "Specs for every task: import contacts, add a mailbox, and help when notifications are blocked in each browser.",
          },
          {
            type: "image",
            src: "/images/onboarding/specs-sticky.png",
            alt: "Sticky onboarding card specs: banner variants at different widths, dark mode, a collapsed 'Continue setting up your inbox' bar, step states for default, hover and completed, and the icon set",
            caption: "Sticky card specs: responsive widths, dark mode, the collapsed state, step states and icons.",
          },
          {
            type: "youtube",
            id: "TZLQxz_KJRs",
            title: "Prototype: New User Onboarding",
            caption: "Prototype walkthrough of the personalization flow.",
          },
          {
            type: "youtube",
            id: "vOJ8n_t7s4Y",
            title: "Prototype: New User Onboarding (Sticky)",
            caption: "Prototype walkthrough of the sticky onboarding card.",
          },
        ],
      },
      {
        title: "10% More Clicks, 27% Completion",
        id: "results",
        content: [
          {
            type: "text",
            body: "We A/B tested the new onboarding with new users. One test compared showing the personalization flow right after sign-up, before people land in their inbox, against showing it right after they land. A separate test measured how well the sticky onboarding worked.",
          },
          {
            type: "text",
            body: "Once the experiment wrapped up, the team moved forward with showing the new onboarding before people land in their inbox. We increased the onboarding's click-through rate by 10% and reached a 27% completion rate.",
          },
        ],
      },
      {
        title: "Moving Fast Without Cutting Corners",
        id: "reflection",
        content: [
          {
            type: "text",
            body: "This was the first larger initiative I led independently, working with several cross-functional partners. It taught me to embrace the speed of growth design without compromising on quality. A few things shaped that.",
          },
          {
            type: "list",
            items: [
              { lead: "Time constraints:", text: "As a growth initiative, the project needed rapid design iteration and implementation. A two-month timeline, one month for design and one for development, meant managing the project efficiently and prioritizing tasks." },
              { lead: "Engineering limitations:", text: "As the project progressed, engineering limitations emerged that affected whether some design features were feasible. Close collaboration between design and engineering kept the user experience intact while working within those constraints." },
              { lead: "Iterative process:", text: "The scope evolved over time based on user feedback, technical constraints and strategic considerations, which took flexibility and adaptability as requirements and priorities changed." },
            ],
          },
        ],
      },
    ],
  },
  "ai-summaries-review": {
    title: "AI Summaries Review",
    description: "",
    role: "Lead Product Designer",
    timeline: "2026",
    tags: ["AI", "Mail Intelligence", "Growth"],
    stats: [],
    // DRAFT copy, written from the case study and resume. Add team names if you want a Team row.
    overview: {
      body: "I was the lead product designer, end to end, from the first placement explorations to a motion prototype I built in Claude Code. It shipped across web, iOS and Android in 2026.",
      // Natalie Almosa-style two-column row under the lead line.
      columns: [
        { label: "My Role", text: "Lead product designer, end to end. I prototyped the motion in Claude Code, and it shipped on web, iOS and Android in 2026." },
        { label: "The Problem", text: "AI summaries were on by default for 48 million daily users. Nobody asked for them, they were sometimes wrong, and they were expensive to run." },
      ],
    },
    navSections: [
      { id: "overview", label: "Introduction" },
      { id: "making-the-opt-in-work", label: "Design Decisions" },
      { id: "same-idea-every-surface", label: "The Solution" },
      { id: "results", label: "Results" },
      { id: "the-detail-i-keep-coming-back-to", label: "Reflection" },
    ],
    heroImage: {
      // Fallback still (the header shows the video below).
      src: "/videos/ai-summaries/summarize-prototype-poster.jpg",
      alt: "Prototype of the message read view with Summarize in the message header",
      // The header plays the prototype recording instead of a still.
      video: {
        src: "/videos/ai-summaries/summarize-prototype.mp4",
        poster: "/videos/ai-summaries/summarize-prototype-poster.jpg",
        label: "Prototype of the message read view: clicking Summarize in the message header shows a Summarizing state, then the summary appears.",
      },
    },
    sections: [
      {
        // Part of the Introduction (merged per IB): no heading, not in the side menu.
        title: "",
        id: "why-this-needed-to-change",
        content: [
          {
            type: "text",
            body: [{ text: "Yahoo Mail had AI summaries on by default across the inbox list, message read, and contextual actions, and none of the 48 million daily users who saw them asked for it. They were inaccurate often enough that a school principal contacted Customer Care over a misleading summary, and running that inference for every user on every email was expensive to match. The fix wasn't removing the feature though. Earlier data showed summaries drove a 14.56% lift in message open rates, so the value was real. What needed to change was consent: cost and user trust were pointing at the same answer independently." }],
          },
          {
            type: "image",
            src: "/images/ai-summaries/context.png",
            // Left part of the desktop inbox, bleeding off the panel's right and bottom edges.
            crop: { x: 0.0545, y: 0.098, w: 0.5, h: 0.6, imageRatio: 8728 / 4248 },
            bleed: true,
            alt: "Yahoo Mail desktop inbox where message snippets are replaced by automatic AI summaries",
            caption: "The inbox before: AI summaries on by default for every user, before any opt-in.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/before-message-read.webp",
            crop: { x: 0.05, y: 0.071, w: 0.7, h: 0.53, imageRatio: 2000 / 1208 },
            bleed: true,
            alt: "Yahoo Mail message read before the change: an automatic AI summary card fills the top of the email, above the subject line",
            caption: "Message read before: a summary card sat on top of every email, whether you wanted one or not.",
          },
        ],
      },
      {
        title: "Making the Opt-In Actually Work",
        id: "making-the-opt-in-work",
        content: [
          {
            type: "text",
            body: "The bet: move inbox list summaries to opt-out and message read to on-demand, matching how deliberately each surface gets used. Scanning a list happens before anything's been decided, so summaries there earn trust passively; message read is already a deliberate action, so it asks each time instead. The button itself landed in the message header after testing placements below the subject line and in the action bar, the one spot that didn't compete with the sender's own CTA.",
          },
          {
            type: "image-row",
            images: [
              {
                src: "/images/ai-summaries/placement-below-subject.webp",
                crop: { x: 0.12, y: 0.157, w: 0.5925, h: 0.269, imageRatio: 2000 / 1208 },
                alt: "Placement option: Get takeaways and View schedule buttons directly below the subject line",
                label: "Below the subject line",
              },
              {
                src: "/images/ai-summaries/placement-action-bar.webp",
                crop: { x: 0.12, y: 0.157, w: 0.5925, h: 0.269, imageRatio: 2000 / 1208 },
                alt: "Placement option: a Summarize button in the top action bar, next to the navigation arrows",
                label: "In the action bar",
              },
              {
                src: "/images/ai-summaries/placement-message-header.webp",
                crop: { x: 0.12, y: 0.157, w: 0.5925, h: 0.269, imageRatio: 2000 / 1208 },
                alt: "Placement option: Get takeaways and View schedule buttons in the message header, beside the sender's Visit site button",
                label: "In the message header (shipped)",
              },
            ],
            stack: true,
            caption: "Three placements explored. Message header won. Click any to see the full screen.",
          },
          {
            type: "text",
            body: "The header also had to hold up at the compressed right-pane width. Rather than truncate or hide, it reflows: actions wrap to a second row instead of losing the grouping.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/right-pane-preview.png",
            crop: { x: 0.0542, y: 0.0693, w: 0.8916, h: 0.8376, imageRatio: 1513 / 1010 },
            alt: "Right pane preview at a narrow width: Summarize and Add to calendar sit under the sender, with Visit site wrapped to a second row",
            caption: "Same buttons, different layout. Grouping stays intact.",
          },
          {
            type: "text",
            body: "Users had just had summaries turned off, so \"Turn on message summaries?\" needed to show, not tell. The onboarding card animates through a real email instead, subject line into a shimmer transition into the summary, so people see what they'd get before they choose it.",
          },
          {
            type: "image-lottie",
            src: "/images/ai-summaries/onboarding-web.png",
            // Window only (trims Figma's dark export border).
            crop: { x: 0.049, y: 0.0693, w: 0.9019, h: 0.8376, imageRatio: 1672 / 1010 },
            alt: "Yahoo Mail inbox with a 'Turn on message summaries?' banner previewing summarized emails",
            lottie: {
              src: "/lottie/ai-summaries-web.json",
              ratio: "1100 / 264",
              // The banner's preview list, measured in the export (606,255 to 1143,384).
              overlay: { left: 34.75, top: 21.87, width: 35.68 },
              label: "Animation in the banner: each email's subject line shimmers and turns into its AI summary.",
            },
            caption: "The onboarding banner shows real emails turning into summaries, instead of describing the feature.",
          },
        ],
      },
      {
        title: "Same Idea, Every Surface",
        id: "same-idea-every-surface",
        content: [
          {
            type: "text",
            body: "Four surfaces, two platforms. Inbox list: standard subject lines and snippets restored by default. Message read: a Summarize button in the header loads the TLDR on demand, alongside contextual actions and the sender's primary CTA. After two taps, users can opt into automatic summaries going forward.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/solution-web-inbox.png",
            crop: { x: 0.049, y: 0.0693, w: 0.9019, h: 0.8376, imageRatio: 1672 / 1010 },
            alt: "Web inbox with summaries off: each row shows the subject and the sender's own preview text again",
            caption: "Web inbox: summaries off by default, standard snippets restored.",
          },
          {
            type: "image",
            src: "/images/ai-summaries/final-message-read.webp",
            crop: { x: 0.05, y: 0.071, w: 0.9, h: 0.835, imageRatio: 2000 / 1208 },
            alt: "Web message read with Summarize and Add to calendar buttons in the message header, beside the sender's Visit site button",
            caption: "Web message read: Summarize lives in the message header.",
          },
          {
            type: "image-row",
            size: "phone",
            images: [
              {
                src: "/images/ai-summaries/onboarding-mobile.png",
                alt: "Mobile onboarding bottom sheet asking to turn on message summaries, with a live preview of a summarized email",
                radius: "12.2% / 5.6%", // same phone corner shape as the message read next to it
              },
              {
                src: "/images/ai-summaries/solution-mobile-message-read.png",
                alt: "Mobile message read with a Summarize button under the subject line",
                // Match the phone's own rounded corners (clipped at ≈49px on a 402×874 export, just inside the ≈42px curve) so the
                // dark Figma canvas outside them doesn't show.
                radius: "12.2% / 5.6%",
              },
            ],
            caption: "On mobile: the opt-in becomes a bottom sheet, and Summarize stays on demand.",
          },
        ],
      },
      {
        // DRAFT: only the 84% / no-drop figures come from the resume. Check the
        // rest against the real readout before publishing.
        title: "84% Fewer Summaries, Same Engagement",
        id: "results",
        content: [
          {
            type: "text",
            body: "We shipped the change across web, iOS and Android. Summary volume dropped by 84%, and engagement didn't drop with it. That gap is the result: most automatic summaries weren't doing work people valued, but every one of them still cost inference to generate. The summaries that remain are ones people chose to see, which is the kind of AI that builds trust instead of spending it.",
          },
        ],
      },
      {
        title: "The Detail I Keep Coming Back To",
        id: "the-detail-i-keep-coming-back-to",
        content: [
          {
            type: "text",
            body: "The cost mandate and the user trust problem aligned perfectly, which made stakeholder buy-in easier than expected. The two-tap opt-in path is the detail I keep coming back to. It lets a user discover the feature through use rather than asking them to make a decision before they know if they want it. At 48 million daily users, designing AI features is really designing for trust. The feature only earns its place if people feel like it's working for them.",
          },
        ],
      },
    ],
  },
};

type ContentBlock =
  | { type: "text"; body: string | { text: string; highlight?: string }[] }
  | { type: "image"; src: string; alt: string; caption?: string; placeholder?: boolean; crop?: Crop; bleed?: boolean }
  | { type: "video"; src: string; caption?: string; placeholder?: boolean }
  | { type: "lottie"; src: string; label: string; ratio: string; caption?: string }
  | { type: "youtube"; id: string; title: string; caption?: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  | {
      type: "image-lottie";
      src: string;
      crop: Crop;
      alt: string;
      caption?: string;
      lottie: { src: string; ratio: string; overlay: LottieOverlay; label: string };
    }
  | {
      type: "image-row";
      /** "phone" caps each image at 300px so portrait screens don't get huge. */
      size?: "phone";
      /** One per row instead of side by side. */
      stack?: boolean;
      images: { src: string; alt: string; label?: string; placeholder?: boolean; crop?: Crop; radius?: string }[];
      caption?: string;
    }
  | { type: "subheading"; text: string; id?: string }
  | {
      type: "compare";
      before: { src: string; alt: string; placeholder?: boolean };
      after: { src: string; alt: string; placeholder?: boolean };
      caption?: string;
    }
  | {
      type: "annotated-image";
      src: string;
      alt: string;
      placeholder?: boolean;
      caption?: string;
      annotations: { x: number; y: number; label: string }[];
    };
type Section = { number?: string; title: string; id?: string; body?: string; content?: ContentBlock[] };
type Stat = { label: string; value: string };
type Summary = { description: string; meta: { label: string; value: string }[] };
type CaseStudy = {
  /** Draft case studies 404 and aren't built, so unfinished work stays private. */
  draft?: boolean;
  title: string;
  description: string;
  role: string;
  timeline: string;
  tags: string[];
  stats: Stat[];
  summary?: Summary;
  tagline?: string;
  heroImage?: { src: string; alt: string; crop?: Crop; video?: { src: string; poster: string; label: string } };
  intro?: string;
  /** Natalie Almosa-style intro under the header: a dark lead line, a gray
      paragraph about the role, then small label/value rows. */
  overview?: { lead?: string; body: string; columns?: { label: string; text: string }[]; meta?: { label: string; value: string }[]; image?: { src: string; alt: string; caption?: string; crop?: Crop }; video?: { src: string; poster: string; label: string; caption?: string } };
  navSections?: { id: string; label: string }[];
  sections: Section[];
};

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES[slug];
  if (!cs || cs.draft) notFound();

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", position: "relative" }}>
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Nav */}
        <nav style={{
          margin: "0 auto",
          padding: "1.5rem var(--page-pad)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <Logo />
          {!cs.navSections && (
            <Link href="/#work" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "none", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              ← Work
            </Link>
          )}
        </nav>

        <div className={cs.navSections ? "cs-grid" : undefined}>
          {cs.navSections && (
            <aside className="section-nav-wrapper" style={{ position: "sticky", top: 120, alignSelf: "start", zIndex: 3 }}>
              <SectionNav items={cs.navSections} />
            </aside>
          )}

          <div>
          {/* With an intro, the title sits above the header, on the page background. */}
          {cs.overview && (
            <div className={cs.navSections ? "grid-breakout" : undefined}>
              <h1 style={{ fontFamily: titleSerif.style.fontFamily, fontSize: "clamp(3rem, 7vw, 4.75rem)", fontWeight: 400, lineHeight: 1, letterSpacing: "-0.01em", color: "var(--text)", textAlign: "center", padding: "1.75rem 0 1.5rem" }}>
                {cs.title}
              </h1>
            </div>
          )}
          {/* Case study header + hero image sit on a full-bleed gray background
              that's sized to match this container's natural content height,
              no JS measurement needed, the fill just fills its positioned parent. */}
          <div
            id="hero-container"
            className={cs.navSections ? "grid-breakout" : undefined}
            style={cs.navSections ? { position: "relative" } : undefined}
          >
          {cs.navSections && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                // Bleeds out to the window edges using the page margin, rather
                // than 100vw (which includes the scrollbar and caused sideways scroll).
                left: "calc(-1 * var(--page-pad))",
                right: "calc(-1 * var(--page-pad))",
                background: "none", // no gradient behind the header image (per IB)
                zIndex: 0,
              }}
            />
          )}
          <div style={cs.navSections ? { position: "relative", zIndex: 1, padding: cs.overview ? "0 2.5rem" : "2.5rem 2.5rem 0" } : undefined}>
          <header style={{ margin: cs.navSections ? undefined : "0 auto", padding: cs.navSections ? 0 : "4rem var(--page-pad) 3rem" }}>
              {/* With an intro, the title moves below the header (see #overview). */}
              {!cs.overview && <h1 className="font-display" style={{
                fontSize: "clamp(2.5rem, 6vw, 3.75rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                textAlign: "center",
                color: "var(--text)", // dark title: white would be too faint on the light gradient
                marginBottom: cs.tagline ? "1.5rem" : (cs.navSections ? "1rem" : "3rem"),
              }}>
                {cs.title}
              </h1>}

            {cs.tagline && (
              <p style={{ fontSize: "1.1rem", lineHeight: 1.5, fontWeight: 400, color: cs.heroImage ? "#fff" : "var(--text)", maxWidth: 640, marginBottom: "3rem" }}>
                {cs.tagline}
              </p>
            )}

            {cs.summary ? (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: "4rem", alignItems: "start", marginBottom: "2.5rem" }}>
                {/* Left: description */}
                <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.6, fontWeight: 400, maxWidth: 480 }}>
                  {cs.summary.description}
                </p>
                {/* Right: meta */}
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                  {cs.summary.meta.map(m => (
                    <div key={m.label}>
                      <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 6 }}>{m.label}</p>
                      <p style={{ fontSize: 14, lineHeight: 1.5 }}>{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : cs.description && (
              <>
                <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.6, fontWeight: 400, marginBottom: "2.5rem" }}>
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
                      <p style={{ fontSize: 14, color: "var(--accent)", fontWeight: 700 }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </header>

          {/* Final design, shown up front like Natalie Almosa's case study. */}
          {cs.heroImage && (
            // Wider than the text layout and cut off at the bottom of the header, like Natalie's.
            <div className={cs.navSections ? "hero-media" : undefined} style={cs.navSections ? undefined : { margin: "0 var(--page-pad) 4rem" }}>
              {cs.heroImage.video ? (
                <span className="media-frame-screen" style={{ display: "block" }}>
                  <LoopingVideo src={cs.heroImage.video.src} poster={cs.heroImage.video.poster} label={cs.heroImage.video.label} />
                </span>
              ) : (
                <MediaFrame
                  src={cs.heroImage.src}
                  alt={cs.heroImage.alt}
                  crop={cs.heroImage.crop}
                  bare
                  kind="image"
                  style={{ borderRadius: "12px 12px 0 0" }}
                />
              )}
            </div>
          )}
          </div>
          </div>

      {/* Intro */}
      {cs.intro && (
        <div style={{  margin: "0 auto", padding: cs.navSections ? 0 : "0 var(--page-pad)" }}>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.6, fontWeight: 400, color: "var(--muted)", marginBottom: "4rem" }}>
            {cs.intro}
          </p>
        </div>
      )}

      {/* Case study body */}
      <main style={{  margin: "0 auto", padding: cs.navSections ? "0 0 6rem" : "0 var(--page-pad) 6rem" }}>
        {cs.overview && (
          <section id="overview" aria-label="Introduction" style={{ paddingTop: "2.5rem", scrollMarginTop: "6rem" }}>
            {cs.overview.lead && (
              <p style={{ fontSize: 18, lineHeight: 1.35, color: "var(--text)", fontWeight: 400 }}>
                {cs.overview.lead}
              </p>
            )}
            {cs.overview.columns ? (
              <div className="overview-columns">
                {cs.overview.columns.map(c => (
                  <div key={c.label}>
                    <h2 style={{ fontSize: 13, fontWeight: 400, color: "#6e6e6e", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{c.label}</h2>
                    <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--text)" }}>{c.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 16, lineHeight: 1.5, color: "#6e6e6e", marginTop: 8 }}>
                {cs.overview.body}
              </p>
            )}
            {cs.overview.video ? (
              <figure style={{ marginTop: "2rem", marginBottom: 0 }}>
                <span className="media-frame" style={{ borderRadius: 12 }}>
                  <span className="media-frame-screen">
                    <LoopingVideo src={cs.overview.video.src} poster={cs.overview.video.poster} label={cs.overview.video.label} />
                  </span>
                </span>
                {cs.overview.video.caption && (
                  <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{cs.overview.video.caption}</figcaption>
                )}
              </figure>
            ) : cs.overview.image && (
              <figure style={{ marginTop: "2rem", marginBottom: 0 }}>
                <MediaFrame src={cs.overview.image.src} alt={cs.overview.image.alt} crop={cs.overview.image.crop} kind="image" style={{ borderRadius: 12 }} />
                {cs.overview.image.caption && (
                  <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{cs.overview.image.caption}</figcaption>
                )}
              </figure>
            )}
            {cs.overview.meta && (
              <dl style={{ marginTop: "2.5rem", display: "grid", gridTemplateColumns: "140px 1fr", rowGap: 6, fontSize: 14, lineHeight: 1.4 }}>
                {cs.overview.meta.map(m => (
                  <div key={m.label} style={{ display: "contents" }}>
                    <dt style={{ color: "#6e6e6e" }}>{m.label}</dt>
                    <dd style={{ color: "var(--text)", margin: 0 }}>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        )}
        {cs.sections.map((section, i) => (
          <section key={i} id={section.id} style={{
            padding: "1.75rem 0", // 56px between sections (was 88px)
            scrollMarginTop: "6rem",
          }}>
            {section.number && (
              <div className="section-number" style={{ marginBottom: "1rem" }}>{section.number}</div>
            )}
            <div>
              {section.title && (
                <h2 className="font-display" style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  marginBottom: "12px",
                  letterSpacing: "-0.01em",
                }}>
                  {section.title}
                </h2>
              )}
              {section.body && (
                <p style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--muted)", maxWidth: "100%", fontWeight: 400 }}>
                  {section.body}
                </p>
              )}
              {section.content && section.content.map((block, j) => {
                if (block.type === "subheading") return (
                  <h3 key={j} id={block.id} style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "-0.01em", color: "var(--text)", marginTop: 0, marginBottom: 0, scrollMarginTop: "6rem" }}>
                    {block.text}
                  </h3>
                );
                if (block.type === "text") return (
                  <p key={j} style={{
                    fontSize: "16px",
                    lineHeight: 1.6,
                    fontWeight: 400,
                    color: "var(--muted)",
                    maxWidth: "100%",
                    // Breathing room between a paragraph and whatever came before it.
                    marginTop: j === 0 ? 0 : "1.75rem",
                  }}>
                    {Array.isArray(block.body)
                      ? block.body.map((seg, k) =>
                          seg.highlight ? (
                            <span key={k} style={{ background: seg.highlight, padding: "0.05em 0.3em", borderRadius: 3, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
                              {seg.text}
                            </span>
                          ) : (
                            <span key={k}>{seg.text}</span>
                          )
                        )
                      : block.body}
                  </p>
                );
                if (block.type === "image") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <MediaFrame src={block.src} alt={block.alt} placeholder={block.placeholder} crop={block.crop} bleed={block.bleed} kind="image" style={{ borderRadius: 12 }} />
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "image-row") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <div className={block.stack ? "media-frame media-group" : undefined} style={{ display: "grid", gridTemplateColumns: block.stack ? "minmax(0, 1fr)" : `repeat(${block.images.length}, minmax(0, ${block.size === "phone" ? "300px" : "1fr"}))`, justifyContent: "center", gap: block.size === "phone" || block.stack ? "1.5rem" : "0.75rem" }}>
                      {block.images.map((img, k) => (
                        <div key={k}>
                          <MediaFrame src={img.src} alt={img.alt} placeholder={img.placeholder} crop={img.crop} bare={block.stack} kind="image" style={{ borderRadius: img.radius ?? 12, ...(img.placeholder && block.size === "phone" ? { aspectRatio: "9 / 19.5" } : {}) }} />
                          {img.label && (
                            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.4rem", textAlign: "center" }}>{img.label}</p>
                          )}
                        </div>
                      ))}
                    </div>
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "youtube") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <span className="media-frame-screen" style={{ display: "block", aspectRatio: "16 / 9" }}>
                      {/* Privacy-enhanced embed: no YouTube cookies until the viewer presses play. */}
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${block.id}?rel=0`}
                        title={block.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
                      />
                    </span>
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "list") return (
                  <ul key={j} style={{ marginTop: j === 0 ? 0 : "1rem", paddingLeft: "1.25rem", listStyle: "disc", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {block.items.map((it, k) => (
                      <li key={k} style={{ fontSize: 16, lineHeight: 1.6, color: "var(--muted)" }}>
                        {it.lead && <strong style={{ fontWeight: 700, color: "var(--text)" }}>{it.lead} </strong>}
                        {it.text}
                      </li>
                    ))}
                  </ul>
                );
                if (block.type === "image-lottie") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <span style={{ display: "block", position: "relative" }}>
                      <MediaFrame src={block.src} alt={block.alt} crop={block.crop} kind="image" style={{ borderRadius: 12 }} />
                      <LottieAnimation src={block.lottie.src} label={block.lottie.label} ratio={block.lottie.ratio} overlay={block.lottie.overlay} />
                    </span>
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "lottie") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <span className="media-frame" style={{ borderRadius: 12 }}>
                      <span className="media-frame-screen">
                        <LottieAnimation src={block.src} label={block.label} ratio={block.ratio} />
                      </span>
                    </span>
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "video") return (
                  <figure key={j} style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                    <MediaFrame src={block.src} alt={block.caption ?? "Prototype video"} placeholder={block.placeholder} kind="video" style={{ borderRadius: 12 }} />
                    {block.caption && (
                      <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>{block.caption}</figcaption>
                    )}
                  </figure>
                );
                if (block.type === "annotated-image") return (
                  <AnnotatedImage
                    key={j}
                    src={block.src}
                    alt={block.alt}
                    placeholder={block.placeholder}
                    annotations={block.annotations}
                    caption={block.caption}
                  />
                );
                if (block.type === "compare") return (
                  <BeforeAfterSlider key={j} before={block.before} after={block.after} caption={block.caption} />
                );
                return null;
              })}
            </div>
          </section>
        ))}
      </main>
        </div>
        </div>
      </div>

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
        <Link href="/#work" style={{ color: "var(--muted)", textDecoration: "none" }}>← Back to work</Link>
      </footer>
    </div>
  );
}

export function generateStaticParams() {
  return Object.entries(CASE_STUDIES)
    .filter(([, cs]) => !cs.draft)
    .map(([slug]) => ({ slug }));
}
