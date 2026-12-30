import type {
  About,
  Contact,
  Experience,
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
  location: "Nigeria",
  headline: {
    lead: "Building Thoughtful Products,",
    emphasis: "One Line at a Time",
  },
  // Set to false to hide "Open to work" on every page.
  available: true,
  email: "kelvinimarhiagbe3@gmail.com",
  about:
    "I'm Kevin, a frontend engineer turning ideas into products with React, Next.js and TypeScript. Exploring full-stack engineering, one product at a time.",
};

// The page visitors see first, before the portfolio.
export const intro: Intro = {
  headline: {
    lead: "From Interface To Database, I Build",
    emphasis: "Products That Last",
  },
  // The first paragraph is also in the description search engines show.
  text: [
    "I design clean interfaces, write secure code and solve problems at the root. Always curious, always building something better.",
  ],
  // A new name also needs a logo in components/tech-keys.tsx.
  stack: ["TypeScript", "React", "Next.js"],
};

export const about: About = {
  headline: { lead: "Bring me the", emphasis: "messy problem" },
  // The first paragraph stands out.
  text: [
    "I’m a frontend engineer with a systems mindset. I care about how an application looks and feels, but also how its parts fit together, how data flows and how well it holds up as it grows.",
    "I build with React, Next.js and TypeScript. I’m drawn to clean, intuitive design, thoughtful architecture, performance and application security. I use AI to explore solutions, challenge assumptions and accelerate development, while staying hands-on with the engineering decisions.",
    "I’m naturally curious. I like getting to the root of a problem, understanding the trade-offs and building solutions that are easy to maintain. That often takes me beyond the frontend into APIs, databases, authentication and deployment.",
  ],
  now: {
    title: "Frontpage",
    text: "An RSS reader that brings favourite sites into one personalised experience. It’s a space for me to think through the entire product, from the interface to the systems behind it.",
    href: "https://rss-readers.netlify.app",
  },
};

export const contact: Contact = {
  headline: { lead: "Have something to build?", emphasis: "Let’s talk." },
  text: "Send me an email, or message me on WhatsApp.",
};

export const introLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio#work" },
  { label: "Skills", href: "/portfolio#stack" },
  { label: "Experience", href: "/portfolio#experience" },
];

export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/portfolio#work" },
  { label: "Stack", href: "/portfolio#stack" },
  { label: "Experience", href: "/portfolio#experience" },
  { label: "Contact", href: "/contact" },
];

// TODO: add LinkedIn and Telegram, such as
// { label: "LinkedIn", href: "https://www.linkedin.com/in/your-name" }.
export const socialLinks: SocialLink[] = [
  { label: "WhatsApp", href: "https://wa.me/2349129953824" },
  { label: "GitHub", href: "https://github.com/bkay-stack" },
];

export const projects: Project[] = [
  {
    title: "Frontpage",
    description: "An RSS reader: one place to follow your favourite sites.",
    stack: ["Next.js"],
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
    title: "Nextcut",
    description:
      "A barbershop website. Pick a service, a barber and a time in a four-step booking form, no account needed.",
    stack: ["Next.js"],
    art: "booking",
    // TODO: add "How I fixed it" in your own words.
    notes: [
      {
        title: "What was tricky?",
        text: "Motion. I hadn’t done it before. More to come.",
      },
    ],
    inProgress: true,
    liveUrl: "https://nextcut-xi.vercel.app",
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
    text: "An RSS reader with Next.js, and my way into full-stack.",
    current: true,
  },
];

// Keep it short: three or four keys a group, one word each where possible.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind"],
    core: true,
  },
  { title: "Backend", skills: ["PostgreSQL", "REST", "Auth"] },
  { title: "QA", skills: ["Jest", "Vitest", "Playwright"] },
  {
    title: "Delivery",
    skills: ["GitHub Actions", "Docker", "Railway", "Vercel"],
  },
  { title: "Performance", skills: ["Caching", "Rendering", "Lazy loading"] },
];
