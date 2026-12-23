export type Project = {
  id: string;
  addedToPortfolio?: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  githubUrl?: string;
  contribution?: string;
  development?: { phase: string; name: string; status: "Complete" | "Testing" | "In progress" | "Planned" }[];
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
  {
    id: "gmu-nexora",
    title: "GMU NEXORA",
    subtitle: "Academic Continuity and Knowledge Management Platform",
    category: "Full-Stack Development",
    description: "When faculty members leave, retire or transfer, departments can lose access to teaching materials and institutional knowledge. GMU NEXORA helps faculty share resources and hand over their work to colleagues.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Git", "GitHub"],
    screenshots: [],
    development: [
      { phase: "1", name: "Core academic platform", status: "Complete" },
      { phase: "2", name: "Personal academic workspace", status: "Complete" },
      { phase: "3.1", name: "Academic resource repository", status: "Complete" },
      { phase: "3.2", name: "Multi-department administration", status: "Complete" },
      { phase: "3.3", name: "Academic knowledge handover", status: "Testing" },
      { phase: "3.4", name: "Academic archive", status: "Planned" },
      { phase: "4", name: "Security, optimization and deployment", status: "Planned" },
    ],
    highlights: [
      "Role-based portals and faculty directories",
      "Departmental resource sharing and personal document management",
      "Academic query assistant",
      "Structured knowledge handover between faculty members",
    ],
    testing: "36 automated tests reported passing. The handover workflow is implemented and undergoing manual acceptance testing.",
    limitations: "Runs locally. Production deployment is planned for Phase 4.",
  },
  {
    id: "harry-voice-studio",
    title: "Harry Voice Studio",
    subtitle: "Local-first AI voice cloning and narration",
    category: "Full-Stack Development",
    description: "Turn long scripts into narration using a personal voice profile. Speech generation runs locally on the CPU without paid APIs.",
    technologies: [
      "Python 3.11", "Pocket TTS", "PyTorch (CPU)", "FastAPI", "SQLite", "FFmpeg",
      "React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "GitHub",
    ],
    screenshots: [],
    development: [
      { phase: "5A", name: "Full-stack narration app", status: "Complete" },
      { phase: "5B", name: "Voice expression, accent accuracy and audio quality", status: "In progress" },
    ],
    highlights: [
      "Generate long-form narration from personal voice profiles",
      "Correct pronunciation and enhance generated audio",
      "Revisit past generations and play audio with a waveform display",
      "Export recordings as WAV or MP3",
    ],
    testing: "Phase 5A is complete. The full-stack application is functional and was verified manually.",
    limitations: "Work continues on emotional expression, Indian accent accuracy and overall audio quality in Phase 5B.",
  },
];
