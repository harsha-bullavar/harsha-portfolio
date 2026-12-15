import {
  Activity, Atom, BarChart3, Braces, Cable, Code2, Database, FileCode2, FileSearch,
  FlaskConical, GitBranch, Github, Globe, KeyRound, Layers, ListChecks, LockKeyhole,
  Monitor, Network, Radar, Server, Shield, ShieldCheck, Table2, Terminal, Triangle,
  Wind, Zap, type LucideIcon,
} from "lucide-react";
import { projects } from "./projects";

type Skill = {
  name: string;
  icon: LucideIcon;
  description: string;
  // Concepts can be learning topics without a documented project application.
  evidence?: string[];
};

type Category = { title: string; icon: LucideIcon; skills: Skill[] };

export const skillCategories: Category[] = [
  {
    title: "Programming Languages", icon: Code2, skills: [
      { name: "Python", icon: Terminal, description: "Process authentication events and calculate carbon footprints." },
      { name: "TypeScript", icon: FileCode2, description: "Define the data that React components receive and display." },
      { name: "C", icon: Braces, description: "Practice programming fundamentals and control flow." },
      { name: "SQL", icon: Database, description: "Query and filter data in relational tables." },
    ],
  },
  {
    title: "Frontend Development", icon: Monitor, skills: [
      { name: "React", icon: Atom, description: "Build interactive dashboards, filters and portfolio sections." },
      { name: "TypeScript", icon: FileCode2, description: "Type component props and interface state." },
      { name: "Tailwind CSS", icon: Wind, description: "Style responsive layouts and reusable interface components." },
    ],
  },
  {
    title: "Backend Development", icon: Server, skills: [
      { name: "FastAPI", icon: Zap, description: "Serve authentication analysis and alert data to the dashboard." },
      { name: "Flask", icon: FlaskConical, description: "Handle requests for activity tracking and carbon calculations." },
      { name: "REST API", icon: Cable, description: "Connect the activity tracker to its Python backend." },
    ],
  },
  {
    title: "Databases", icon: Database, skills: [
      { name: "SQLite", icon: Database, description: "Store activity records for carbon footprint tracking." },
      { name: "SQLAlchemy", icon: Layers, description: "Work with stored records through Python models." },
      { name: "SQL", icon: Table2, description: "Study how relationships and queries organize data." },
    ],
  },
  {
    title: "Libraries and Frameworks", icon: Layers, skills: [
      { name: "Pandas", icon: Table2, description: "Group authentication events for analysis." },
      { name: "Recharts", icon: BarChart3, description: "Visualize security activity in dashboard charts." },
      { name: "React", icon: Atom, description: "Compose reusable views from smaller components." },
      { name: "SQLAlchemy", icon: Database, description: "Map application models to database tables." },
    ],
  },
  {
    title: "Cybersecurity Fundamentals", icon: Shield, skills: [
      { name: "Authentication", icon: KeyRound, description: "Understand sign-in events and how applications verify users.", evidence: ["SSH authentication log analysis", "Secure authentication"] },
      { name: "Network security", icon: Network, description: "Study how devices communicate and where unusual activity can appear.", evidence: [] },
      { name: "Web application security", icon: LockKeyhole, description: "Protect requests against CSRF and limit repeated requests.", evidence: ["CSRF protection and rate limiting"] },
      { name: "Digital forensics", icon: FileSearch, description: "Learn how evidence helps reconstruct an incident timeline.", evidence: [] },
    ],
  },
  {
    title: "Practical Security Skills", icon: Radar, skills: [
      { name: "Authentication log analysis", icon: FileSearch, description: "Review SSH sign-ins for unusual patterns.", evidence: ["SSH authentication log analysis"] },
      { name: "Rule-based threat detection", icon: Radar, description: "Flag patterns consistent with brute force or password spraying.", evidence: ["Rule-based brute-force and password-spraying detection"] },
      { name: "Alert investigation", icon: ShieldCheck, description: "Review flagged events and classify their severity.", evidence: ["Alert investigation and severity classification"] },
      { name: "Source IP analysis", icon: Activity, description: "Compare sign-in activity across source addresses.", evidence: ["Source IP activity analysis"] },
    ],
  },
  {
    title: "Tools and Platforms", icon: Terminal, skills: [
      { name: "Git", icon: GitBranch, description: "Track changes on a dedicated redesign branch." },
      { name: "GitHub", icon: Github, description: "Host source code and project documentation." },
      { name: "Vercel", icon: Triangle, description: "Host the public portfolio." },
      { name: "Vite", icon: Zap, description: "Run the development server and build frontend assets." },
      { name: "Pytest", icon: ListChecks, description: "Test Python backend behavior." },
      { name: "Vitest", icon: Globe, description: "Test frontend behavior." },
    ],
  },
];

export const skillProjects = [
  ...projects.map(project => ({
    title: project.title,
    href: "#project-" + project.id,
    technologies: project.technologies,
    highlights: project.highlights ?? [],
  })),
  {
    title: "Personal Portfolio",
    href: "https://github.com/harsha-bullavar/harsha-portfolio",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Git", "GitHub", "Vercel", "Vite"],
    highlights: [] as string[],
  },
];

export function projectUsage(skills: Skill[]) {
  return skillProjects.flatMap(project => {
    const names = skills.filter(skill => skill.evidence
      ? skill.evidence.some(item => project.highlights.includes(item))
      : project.technologies.includes(skill.name)
    ).map(skill => skill.name);
    return names.length ? [{ ...project, names }] : [];
  });
}
