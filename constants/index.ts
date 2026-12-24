import type {
  Experience,
  HeroFact,
  Intro,
  NavLink,
  Profile,
  Project,
  SkillGroup,
  SocialLink,
} from "@/types";

// Search for "TODO" to find the facts that still need to be filled in.

export const profile: Profile = {
  name: "Kevin",
  role: "Frontend Engineer",
  location: "Benin City, Nigeria",
  city: "Benin City",
  headline: {
    lead: "Frontend engineer building",
    emphasis: "products end to end",
  },
  // TODO: confirm, then add availability: "Available worldwide".
  // TODO: add email: "you@example.com". The contact page then leads with it.
  codingSince: 2021,
  about:
    "I'm Kevin, a frontend engineer in Benin City. I've been coding consistently since 2021, mainly with TypeScript, React and Next.js. I'm now growing into full-stack by building products end to end with Supabase.",
};

// The page visitors see first, before the portfolio.
export const intro: Intro = {
  headline: {
    lead: "From Frontend To Full-Stack, I Build Products",
    emphasis: "End To End",
  },
  text: "I'm Kevin, a frontend engineer in Benin City. Coding since 2021 with TypeScript, React and Next.js — now growing into full-stack with Supabase.",
  tags: [
    { label: "TypeScript" },
    { label: "React" },
    { label: "Next.js" },
    { label: "Supabase", highlight: true },
    { label: "Full-Stack" },
  ],
};

export const introLinks: NavLink[] = [
  { label: "About", href: "/portfolio#top" },
  { label: "Portfolio", href: "/portfolio#work" },
  { label: "Skills", href: "/portfolio#stack" },
  { label: "Experience", href: "/portfolio#experience" },
];

export const heroFacts: HeroFact[] = [
  { label: "Engineer", value: profile.name },
  { label: "Location", value: profile.city },
  { label: "Core stack", value: "TS · React · Next.js" },
  { label: "Growing into", value: "Supabase full-stack", highlight: true },
];

export const navLinks: NavLink[] = [
  { label: "Work", href: "/portfolio#work" },
  { label: "Stack", href: "/portfolio#stack" },
  { label: "Experience", href: "/portfolio#experience" },
  { label: "Contact", href: "/contact" },
];

// TODO: add LinkedIn, WhatsApp, Instagram and Telegram, such as
// { label: "LinkedIn", href: "https://www.linkedin.com/in/your-name" }.
export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/bkay-stack" },
];

export const projects: Project[] = [
  {
    title: "Frontpage",
    description: "An RSS reader: one place to follow your favourite sites.",
    stack: ["Next.js", "Supabase"],
    highlights: ["Login", "Database security", "Search", "Caching"],
    liveUrl: "https://rss-readers.netlify.app",
    featured: true,
    preview: {
      headline: "One place for everything you want to read",
      text: "Frontpage pulls your favourite blogs, newsletters and feeds into one calm reading dashboard. No algorithm. No ads. Just your content.",
      action: "Get Started Free",
      mobileAction: "Try as Guest",
      mobileNote: "No account needed",
    },
    // TODO: add "What was hard?" and "How I fixed it" in your own words.
    notes: [
      {
        title: "What problem?",
        text: "Blogs, newsletters and feeds all live in different places. Frontpage pulls them into one calm reading page.",
      },
    ],
  },
  {
    // TODO: add the stack, status, links and a fuller description.
    title: "Nextcut",
    description: "A booking project.",
    stack: [],
    art: "booking",
  },
  {
    // TODO: add the stack, status, links and a fuller description.
    title: "Ticket Generator",
    description: "A forms project.",
    stack: [],
    art: "forms",
  },
];

// Oldest first, like a commit history.
export const experiences: Experience[] = [
  {
    label: "2021",
    title: "First commit",
    text: "Started coding, and kept at it.",
  },
  {
    label: "Practice",
    title: "Frontend Mentor builds",
    text: "Todo App, Shopping Cart, URL Shortener, Social Media Dashboard and Newsletter Form.",
  },
  {
    // TODO: add period (the dates) and text (what you did).
    label: "Intern",
    title: "Frontend Developer Intern",
    company: "Service Dey",
  },
  {
    // TODO: add period (the dates) and text (what you did).
    label: "Role",
    title: "Frontend Developer",
    company: "Wema Store",
  },
  {
    label: "Now",
    title: "Building Frontpage",
    text: "An RSS reader with Next.js and Supabase, and my way into full-stack.",
    current: true,
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Mainly", skills: ["TypeScript", "React", "Next.js"] },
  {
    title: "Growing into",
    skills: ["Supabase", "Full-stack"],
    learning: true,
  },
];
