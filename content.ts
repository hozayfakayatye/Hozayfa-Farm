import type { LocId } from "./game";

/**
 * ALL portfolio content lives here. Items marked `placeholder: true` are editable stand-ins:
 * nothing in this file invents achievements, clients or work history. Replace them with real ones.
 */

export const PROFILE = {
  name: "Hozayfa Kayatye",
  brand: "HOZAYFA KAYATYE",
  initials: "HK",
  siteTitle: "HOZAYFA'S FARM",
  title: "Creative Developer & UI/UX Designer",
  tagline: "Growing Ideas. Building Digital Experiences.",
  subtitle: "A Journey of Creativity",
  email: "hozayfakayatye@gmail.com",
  phone: "+20 0100 52 52 185",
  phoneHref: "tel:+201005252185",
  linkedin: "https://eg.linkedin.com/in/hozayfakayatye",
};

export interface Item {
  title: string;
  text?: string;
  meta?: string;
  tags?: string[];
  placeholder?: boolean;
}

export interface SectionData {
  id: LocId;
  eyebrow: string;
  title: string;
  intro?: string;
  groups?: { heading: string; items: Item[] }[];
}

export const SECTIONS: Record<LocId, SectionData> = {
  entrance: {
    id: "entrance",
    eyebrow: "Welcome to the farm",
    title: PROFILE.name,
    intro: `${PROFILE.title}. ${PROFILE.tagline}`,
    groups: [
      {
        heading: "What you'll find here",
        items: [
          { title: "About", text: "Who I am and how I got here — at the farmer's house." },
          { title: "Skills", text: "Design and technical skills — in the greenhouse." },
          { title: "Projects", text: "Case studies growing in the crop fields." },
          { title: "Experience & education", text: "My path so far — by the irrigation canal." },
          { title: "Contact", text: "Say hello at the village market." },
        ],
      },
    ],
  },
  house: {
    id: "house",
    eyebrow: "About",
    title: "About Hozayfa Kayatye",
    intro:
      "I'm a Management Information Systems student who loves computers and enjoys turning ideas into clear, well-designed digital experiences.",
    groups: [
      {
        heading: "Background",
        items: [
          {
            title: "Studying Management Information Systems",
            text: "At an institute of administrative sciences and computer — learning how information, people and business processes connect.",
          },
          {
            title: "Creative interests",
            text: "Graphic design, artificial intelligence and data analysis — the three areas I am actively growing in.",
          },
        ],
      },
      {
        heading: "Personal story",
        items: [
          {
            title: "Your story goes here",
            text: "Edit this block in src/lib/content.ts — write two or three honest sentences about what drives you and what you want to build.",
            placeholder: true,
          },
        ],
      },
    ],
  },
  greenhouse: {
    id: "greenhouse",
    eyebrow: "Skills",
    title: "Design & technical skills",
    intro: "Skills I am growing in. Add the tools you actually use — keep the list honest.",
    groups: [
      {
        heading: "Design skills",
        items: [
          { title: "UI/UX design", text: "Designing clear, usable interfaces and flows." },
          { title: "Graphic design", text: "Visual identity, layouts and social media visuals." },
          { title: "Your design tools", text: "e.g. Figma, Photoshop… add the ones you use.", placeholder: true },
        ],
      },
      {
        heading: "Technical skills",
        items: [
          { title: "Web development", text: "Building responsive websites and interactive front-ends." },
          { title: "Artificial intelligence", text: "Using AI tools to speed up creative and analytical work." },
          { title: "Data analysis", text: "Cleaning, analysing and presenting data clearly." },
          { title: "Your technologies", text: "e.g. languages, frameworks, libraries — add yours.", placeholder: true },
        ],
      },
    ],
  },
  fields: {
    id: "fields",
    eyebrow: "Projects",
    title: "Crop fields: projects & case studies",
    intro: "Every project below is an editable placeholder. Replace each one with a real case study as you finish it.",
    groups: [
      {
        heading: "Case studies",
        items: [
          {
            title: "Project title",
            meta: "Category · Year",
            text: "Describe the problem, your role, the process and the result. Add a link or screenshot when it's ready.",
            tags: ["Tool", "Tool", "Tool"],
            placeholder: true,
          },
          {
            title: "Project title",
            meta: "Category · Year",
            text: "A second project — keep each description short and concrete.",
            tags: ["Tool", "Tool"],
            placeholder: true,
          },
          {
            title: "Project title",
            meta: "Category · Year",
            text: "A third project. Quality over quantity: three strong case studies beat ten thin ones.",
            tags: ["Tool", "Tool"],
            placeholder: true,
          },
        ],
      },
    ],
  },
  irrigation: {
    id: "irrigation",
    eyebrow: "Experience & education",
    title: "The path so far",
    intro: "Where I'm studying, what I've done, and what I'm still working towards.",
    groups: [
      {
        heading: "Education",
        items: [
          {
            title: "Management Information Systems",
            meta: "Institute of administrative sciences & computer",
            text: "Currently studying.",
          },
        ],
      },
      {
        heading: "Experience",
        items: [
          {
            title: "No professional experience listed yet",
            text: "Add internships, freelance work or volunteering here when you have them.",
            placeholder: true,
          },
        ],
      },
      {
        heading: "Certifications",
        items: [
          {
            title: "No certifications listed yet",
            text: "Add courses and certificates here as you earn them.",
            placeholder: true,
          },
        ],
      },
    ],
  },
  market: {
    id: "market",
    eyebrow: "Contact",
    title: "Visit the village market",
    intro: "Have an idea, a project or just a question? Send a message or find me online.",
  },
};

export const SOCIALS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "Mobile", value: PROFILE.phone, href: PROFILE.phoneHref },
  { label: "LinkedIn", value: "hozayfakayatye", href: PROFILE.linkedin },
];
