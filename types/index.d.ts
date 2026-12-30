export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

/** The emphasis comes last and is set in the main color. */
export type Headline = { lead: string; emphasis: string };

export type Profile = {
  name: string;
  role: string;
  location: string;
  headline: Headline;
  /** Shows "Open to work" in the navbar. */
  available?: boolean;
  /** Leave out until confirmed. The contact page shows it as the main button. */
  email?: string;
  about: string;
};

export type TechName = "TypeScript" | "React" | "Next.js";

export type Intro = {
  headline: Headline;
  text: string[];
  stack: TechName[];
};

export type About = {
  headline: Headline;
  text: string[];
  /** What you are building at the moment. */
  now: { title: string; text: string; href: string };
};

export type Contact = {
  headline: Headline;
  text: string;
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  highlights?: string[];
  /** Words for the drawn picture of the app. Keep them true to the live site. */
  preview?: {
    headline: string;
    text: string;
    action: string;
    mobileAction: string;
    mobileNote: string;
  };
  notes?: { title: string; text: string }[];
  /** Which decorative drawing the shelf card shows. */
  art?: "booking" | "forms";
  /** Shows an "In progress" label. Remove it once the project is finished. */
  inProgress?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
};

export type Experience = {
  /** The short word on the left, such as a year or the kind of work. */
  label: string;
  title: string;
  company?: string;
  /** Leave out until the dates are confirmed. */
  period?: string;
  text?: string;
  current?: boolean;
};

export type SkillGroup = {
  title: string;
  skills: string[];
  /** Fills the group's keys in, so your main skills stand out. */
  core?: boolean;
};
