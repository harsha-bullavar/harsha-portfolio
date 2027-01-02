import { CERTIFICATIONS, isLearningCredential } from "./certifications";
import { educationEntries } from "./portfolio";
import { projects } from "./projects";

type Experience = {
  role: string;
  organization: string;
  start: string;
  end: string;
  logo?: string;
  appointment?: { letter: string; tenure: string; responsibilities: string[] };
  confirmedStatus: "Ongoing" | "Completed";
  category?: string;
  description: string;
  milestone?: { title: string; kind: string; detail: string };
};

export const experience: Experience[] = [
  {
    role: "Campus Mantri",
    organization: "GeeksforGeeks",
    start: "2027-01-01",
    end: "2027-06",
    confirmedStatus: "Ongoing",
    category: "Campus Leadership & Community Engagement",
    description: "Appointed as the official GeeksforGeeks representative at GM University, with responsibilities focused on connecting students with technical learning opportunities, organizing campus events and fostering student community engagement.",
    logo: "/experience/gfg-logo.png",
    appointment: {
      letter: "/experience/gfg-campus-mantri-appointment-letter.png",
      tenure: "6 months",
      responsibilities: [
        "Connect students with GeeksforGeeks and its learning resources.",
        "Organize campus events and student engagement activities.",
        "Help peers discover technical learning opportunities.",
        "Represent GeeksforGeeks with integrity and professionalism.",
      ],
    },
    milestone: {
      title: "Selected as GeeksforGeeks Campus Mantri",
      kind: "Leadership & Achievement",
      detail: "Selected as the official GeeksforGeeks representative at GM University, marking a new chapter in my campus leadership and student community journey.",
    },
  },
  {
    role: "Cyber Security Intern",
    organization: "Zaalima Development Pvt. Ltd.",
    logo: "/experience/zaalima-logo.webp",
    start: "2026-12-25",
    end: "2027-03-25",
    confirmedStatus: "Ongoing",
    description: "Currently pursuing a three-month cybersecurity internship at Zaalima Development Pvt. Ltd. Onboarding has been completed, and project allocation is awaited.",
  },
];

export function displayDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long", year: "numeric", day: date.length === 10 ? "numeric" : undefined, timeZone: "UTC",
  });
}

type Milestone = {
  start: string;
  title: string;
  detail: string;
  kind: string;
  href: string;
  entry?: Experience;
};

export const milestones: Milestone[] = [
  ...educationEntries.map(e => ({
    start: e.start, title: e.qualification, detail: e.institution, kind: "Education", href: "#education",
  })),
  ...CERTIFICATIONS.flatMap(c => c.start ? [{
    start: c.start, title: c.title, detail: c.organization, kind: c.kind,
    href: isLearningCredential(c) ? "#certifications" : "#achievements",
  }] : []),
  {
    start: "2026-12-10",
    title: "Eco-Track 2.0 — Project Evolution",
    kind: "Project Development",
    detail: "Revisited and enhanced my earlier hackathon project, reflecting my growth in full-stack development.",
    href: "#project-ecotrack-2",
  },
  {
    start: "2025-11-11",
    title: "Eco-Track 1.0 — Hackathon Experience",
    kind: "Hackathon",
    detail: "Participated in a hackathon in Tumakuru, collaborating with my teammate to build a sustainability-focused solution.",
    href: "#achievements",
  },
  ...projects.flatMap(p => p.addedToPortfolio && p.id !== "ecotrack-2" ? [{
    start: p.addedToPortfolio, title: p.title, detail: "Added to my portfolio", kind: "Project", href: "#project-" + p.id,
  }] : []),
  ...experience.map(e => ({
    start: e.start, href: "#experience",
    ...(e.milestone ?? { title: e.role, detail: e.organization, kind: "Experience", entry: e }),
  })),
].sort((a, b) => b.start.localeCompare(a.start));
