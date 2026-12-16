import { CERTIFICATIONS, isLearningCredential } from "./certifications";
import { educationEntries } from "./portfolio";
import { projects } from "./projects";

type Experience = {
  role: string;
  organization: string;
  start: string;
  duration: string;
  confirmedStatus?: "In progress" | "Completed";
};

export const experience: Experience[] = [
  {
    role: "Cyber Security Internship",
    organization: "Zaalima Development Pvt. Ltd.",
    start: "2026-12-25",
    duration: "Three months",
  },
];

export function statusFor(entry: Experience, now = Date.now()) {
  if (now < Date.parse(entry.start + "T00:00:00+05:30")) return "Upcoming";
  return entry.confirmedStatus ?? "Scheduled start";
}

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
  ...CERTIFICATIONS.map(c => ({
    start: c.start, title: c.title, detail: c.organization, kind: c.kind,
    href: isLearningCredential(c) ? "#certifications" : "#achievements",
  })),
  ...projects.flatMap(p => p.addedToPortfolio ? [{
    start: p.addedToPortfolio, title: p.title, detail: "Added to my portfolio", kind: "Project", href: "#project-" + p.id,
  }] : []),
  ...experience.map(e => ({
    start: e.start, title: e.role, detail: e.organization, kind: "Experience", href: "#experience", entry: e,
  })),
].sort((a, b) => a.start.localeCompare(b.start));
