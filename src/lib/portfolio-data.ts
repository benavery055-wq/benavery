export type Category = "code" | "design" | "labs" | "writing";

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "code", label: "Code & Web" },
  { id: "design", label: "Design & Art" },
  { id: "labs", label: "Creative Labs" },
  { id: "writing", label: "Writing" },
];

export type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  blurb: string;
  story: string;
  tags: string[];
  color: "sun" | "berry" | "mint" | "sky" | "grape";
  emoji: string;
  link?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "loop",
    title: "Loopline",
    category: "code",
    year: "2026",
    blurb: "A tiny habit tracker that feels like a game boy.",
    story:
      "Built a pocket-sized habit tracker with streak combos, offline sync and chunky pixel feedback. 12k people use it daily to keep their streaks alive.",
    tags: ["React", "TypeScript", "IndexedDB"],
    color: "mint",
    emoji: "🎮",
    link: "https://example.com/loopline",
  },
  {
    id: "fizz",
    title: "Fizz Soda Rebrand",
    category: "design",
    year: "2025",
    blurb: "Loud cans, louder type for an indie soda brand.",
    story:
      "A full identity refresh: wordmark, can system and launch posters. Sales in the first quarter after launch rose 38%.",
    tags: ["Figma", "Branding", "Packaging"],
    color: "berry",
    emoji: "🥤",
  },
  {
    id: "synth",
    title: "Puddle Synth",
    category: "labs",
    year: "2025",
    blurb: "Click on water ripples to make music.",
    story:
      "A browser experiment where each ripple is a note. Ripples collide into chords. Featured on a handful of creative-coding newsletters.",
    tags: ["Web Audio", "Canvas", "Generative"],
    color: "sky",
    emoji: "🌊",
    link: "https://example.com/puddle",
  },
  {
    id: "essay",
    title: "Why Software Should Be Fun",
    category: "writing",
    year: "2026",
    blurb: "An essay on joy as a product feature.",
    story:
      "A long read on delight, friction and why the best tools feel a little bit like toys. Read by 40k people in its first week.",
    tags: ["Essay", "Product"],
    color: "sun",
    emoji: "✍️",
    link: "https://example.com/fun",
  },
  {
    id: "atlas",
    title: "Atlas Dashboard",
    category: "code",
    year: "2024",
    blurb: "A design system and dashboard for a climate startup.",
    story:
      "Led the front end for an emissions dashboard, shipping a 60-component design system used by four product teams.",
    tags: ["Design System", "Next.js", "Charts"],
    color: "grape",
    emoji: "🌍",
  },
  {
    id: "zine",
    title: "Midnight Zine",
    category: "design",
    year: "2024",
    blurb: "A risograph zine about night-time cities.",
    story: "Illustrated and printed 300 copies of a 24-page riso zine. Sold out at two print fairs.",
    tags: ["Illustration", "Risograph", "Print"],
    color: "sky",
    emoji: "🌙",
  },
  {
    id: "bots",
    title: "Desk Buddies",
    category: "labs",
    year: "2023",
    blurb: "Little robots that react to your Slack status.",
    story: "Microcontroller desk pets that dance when you ship and nap when you're in focus mode.",
    tags: ["Hardware", "Arduino", "3D Print"],
    color: "mint",
    emoji: "🤖",
  },
  {
    id: "notes",
    title: "Field Notes Newsletter",
    category: "writing",
    year: "2023",
    blurb: "Monthly notes on making things on the internet.",
    story: "A monthly letter about side projects, tools and the creative process, with 6k subscribers.",
    tags: ["Newsletter", "Writing"],
    color: "berry",
    emoji: "📮",
  },
];

export const SKILLS: { name: string; tag: string }[] = [
  { name: "React", tag: "React" },
  { name: "TypeScript", tag: "TypeScript" },
  { name: "Figma", tag: "Figma" },
  { name: "Branding", tag: "Branding" },
  { name: "Web Audio", tag: "Web Audio" },
  { name: "Canvas", tag: "Canvas" },
  { name: "Illustration", tag: "Illustration" },
  { name: "Design Systems", tag: "Design System" },
  { name: "Hardware", tag: "Hardware" },
  { name: "Essays", tag: "Essay" },
  { name: "Next.js", tag: "Next.js" },
  { name: "Print", tag: "Print" },
];

export const TIMELINE = [
  {
    period: "2024 — now",
    role: "Independent Designer & Developer",
    org: "Ben Avery Studio",
    points: ["Product design and front end for 15+ startups", "Run a monthly newsletter about making things"],
  },
  {
    period: "2021 — 2024",
    role: "Senior Design Engineer",
    org: "Atlas Climate",
    points: ["Built the design system used by 4 teams", "Led the dashboard rebuild, cutting load time by 60%"],
  },
  {
    period: "2018 — 2021",
    role: "Product Designer",
    org: "Bloop Labs",
    points: ["Designed onboarding that lifted activation by 22%", "Started the company's creative-coding club"],
  },
  {
    period: "2014 — 2018",
    role: "BA, Interaction Design",
    org: "Northfield School of Art",
    points: ["Thesis: playful interfaces for serious tools"],
  },
];

export const TESTIMONIALS = [
  { quote: "Ben makes software that people actually smile at. Rare skill.", who: "Maya Chen", role: "Founder, Loopline", color: "sun" },
  { quote: "Fast, thoughtful, and somehow always fun to work with.", who: "Diego Ramos", role: "Head of Product, Atlas", color: "mint" },
  { quote: "Our rebrand went from safe to iconic. Customers noticed instantly.", who: "Priya Nair", role: "CEO, Fizz Soda", color: "berry" },
  { quote: "Ben designs and ships. No hand-off, no drama, just great work.", who: "Sam Okafor", role: "CTO, Bloop Labs", color: "sky" },
] as const;

export const NOW = {
  building: "A toy-like note-taking app",
  listening: "Khruangbin — A La Sala",
  reading: "The Design of Everyday Things",
  city: "Lisbon",
  timeZone: "Europe/Lisbon",
};

export const CONTACT_EMAIL = "hello@benavery.studio";
