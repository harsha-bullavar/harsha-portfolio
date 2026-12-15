export type Certification = {
  title: string;
  organization: string;
  date: string;
  start: string;
  kind: "Course completion" | "Hackathon participation" | "Competition participation" | "Award";
  credentialUrl: string;
  image?: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Digital Essentials — Mastering Everyday Tech Tools",
    organization: "GM University · SDTCD Cell",
    date: "July 18, 2025 · Semester 2 · Academic Year 2024–25",
    start: "2025-07-18",
    kind: "Course completion",
    credentialUrl: "/certifications/Digital-Essentials-Mastering-Everyday-Tech-Tools.pdf",
  },
  {
    title: "IDEA Hackathon — Ayush Habba 2026",
    organization: "Ayush Habba 2026 Committee",
    date: "January 31–February 1, 2026 · Mangalore",
    start: "2026-01-31",
    kind: "Hackathon participation",
    credentialUrl: "/certifications/Harsha-BR-Ayush-Habba-IDEA-Hackathon-2026.pdf",
  },
  {
    title: "CodeClash Hackathon 2025",
    organization: "GeeksforGeeks",
    date: "October 13, 2025 · GM University Campus",
    start: "2025-10-13",
    kind: "Hackathon participation",
    credentialUrl: "/certifications/Harsha-BR-GFG-CodeClash-2025.pdf",
  },
  {
    title: "Ideathon 2025 — National Level Idea Pitching Contest",
    organization: "Bangalore Institute of Technology · Robo Cell",
    date: "September 29, 2025",
    start: "2025-09-29",
    kind: "Competition participation",
    credentialUrl: "/certifications/Harsha-BR-BIT-Ideathon-2025.pdf",
  },
];
