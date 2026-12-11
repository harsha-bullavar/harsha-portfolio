export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  image?: { file: string; label: string };
  screenshots?: { file: string; label: string }[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "sentinel",
    title: "SENTINEL",
    subtitle: "Security Log Analysis & Threat Detection Platform",
    category: "Cybersecurity",
    description:
      "A SOC-inspired security platform designed to analyze authentication logs, identify potentially suspicious activities using detection rules, investigate security alerts, and generate security reports.",
    highlights: [
      "SSH authentication log analysis",
      "Rule-based brute-force and password-spraying detection",
      "Interactive security dashboards",
      "Alert investigation and severity classification",
      "Source IP activity analysis",
      "CSV and JSON report exports",
    ],
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Pandas", "Recharts", "Vite"],
    image: { file: "overview.png", label: "SENTINEL dashboard overview" },
    screenshots: [
      { file: "log-explorer.png", label: "Log explorer" },
      { file: "threat-detection.png", label: "Threat detection" },
      { file: "security-alerts.png", label: "Security alerts" },
      { file: "alert-investigation.png", label: "Alert investigation" },
      { file: "ip-analysis.png", label: "Source IP analysis" },
      { file: "reports.png", label: "Reports" },
      { file: "settings.png", label: "Settings" },
    ],
    githubUrl: "https://github.com/harsha-bullavar/sentinel-security",
    githubLabel: "View on GitHub",
  },
  {
    id: "ecotrack-2",
    title: "EcoTrack 2.0",
    category: "Full-Stack Development",
    description:
      "A full-stack carbon footprint tracking platform featuring source-backed emission calculations, activity tracking, interactive analytics, personalized recommendations, and a context-aware sustainability assistant. Enhanced from a collaborative hackathon project with a modern interface, modular backend, and application security controls.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "SQLite",
      "SQLAlchemy",
      "REST API",
      "Pytest",
      "Vitest",
    ],
    highlights: [
      "101 passing automated tests",
      "Secure authentication",
      "CSRF protection and rate limiting",
      "Personalized carbon analytics",
      "Light and dark themes",
      "Responsive interface",
    ],
    githubUrl: "https://github.com/harsha-bullavar/Eco-Track",
  },
];
