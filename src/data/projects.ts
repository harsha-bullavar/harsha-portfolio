export type Project = {
  id: string;
  title: string;
  category?: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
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
    image: "/projects/ecotrack-2.png",
    githubUrl: "https://github.com/harsha-bullavar/Eco-Track",
  },
];
