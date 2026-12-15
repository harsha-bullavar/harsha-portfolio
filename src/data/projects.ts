export type Project = {
  id: string;
  addedToPortfolio?: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  githubUrl: string;
  contribution: string;
  testing: string;
  limitations: string;
  demo?: { value: number; label: string }[];
  screenshots: { file: string; caption: string }[];
  githubLabel?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "sentinel",
    addedToPortfolio: "2026-12-11",
    title: "SENTINEL",
    subtitle: "Security Log Analysis & Threat Detection Platform",
    category: "Cybersecurity",
    description: "Explore SSH sign-ins, trace a suspicious pattern back to its source IP and review the events behind each alert. SENTINEL runs locally for defensive security practice.",
    contribution: "I built the local analysis platform, connecting a Python detection engine to a React investigation dashboard.",
    testing: "The release review reports 10 backend and 3 frontend tests passed. All five detection rules matched the expected results on synthetic test cases.",
    limitations: "Designed for one user. Analysis lives in memory and resets when the backend restarts. Synthetic tests do not measure real-world accuracy or false positive rates.",
    demo: [
      { value: 104, label: "Authentication events analyzed" },
      { value: 6, label: "Alerts surfaced" },
      { value: 3, label: "Flagged source IPs" },
    ],
    screenshots: [
      { file: "overview", caption: "Authentication timeline and alert severity" },
      { file: "log-explorer", caption: "SSH event filters and authentication records" },
      { file: "threat-detection", caption: "Detection rules and findings" },
      { file: "security-alerts", caption: "Alerts by severity, source and status" },
      { file: "alert-investigation", caption: "Investigation panel with supporting events" },
      { file: "ip-analysis", caption: "Sign-in activity by source IP" },
      { file: "reports", caption: "Analysis summary and report downloads" },
      { file: "settings", caption: "Detection thresholds and rule settings" },
    ],
    highlights: [
      "SSH authentication log analysis",
      "Rule-based brute-force and password-spraying detection",
      "Interactive security dashboards",
      "Alert investigation and severity classification",
      "Source IP activity analysis",
      "CSV and JSON report exports",
    ],
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Pandas", "Recharts", "Vite"],
    githubUrl: "https://github.com/harsha-bullavar/sentinel-security",
    githubLabel: "View on GitHub",
  },
  {
    id: "ecotrack-2",
    addedToPortfolio: "2026-12-10",
    title: "EcoTrack 2.0",
    category: "Full-Stack Development",
    description: "Track daily activities, compare emissions over time and explore personalized recommendations with the Eco Assistant. The calculator keeps annual lifestyle estimates separate from logged activities.",
    contribution: "EcoTrack began as a team hackathon project. For 2.0, I worked on the React interface, modular Flask backend, emissions calculations, security controls and automated tests.",
    testing: "The repository reports 101 passing tests across the backend (90) and frontend (11).",
    limitations: "Emissions are estimates based on activity inputs and published conversion factors. The app runs locally.",
    screenshots: [
      { file: "dashboard", caption: "Carbon footprint dashboard" },
      { file: "activity-logging", caption: "Recording an emissions activity" },
      { file: "analytics", caption: "Historical emissions analytics" },
      { file: "eco-assistant", caption: "Eco Assistant workspace" },
      { file: "landing", caption: "EcoTrack landing page" },
    ],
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
      "Secure authentication",
      "CSRF protection and rate limiting",
      "Personalized carbon analytics",
      "Light and dark themes",
      "Responsive interface",
    ],
    githubUrl: "https://github.com/harsha-bullavar/Eco-Track",
  },
];
