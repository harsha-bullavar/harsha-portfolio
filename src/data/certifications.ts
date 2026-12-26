export type Certification = {
  title: string;
  organization: string;
  date?: string;
  start?: string;
  kind: "Course completion" | "Hackathon participation" | "Competition participation" | "Workshop attendance" | "Award";
  credentialUrl: string;
  image?: string;
};

export function isLearningCredential(record: Certification) {
  return record.kind === "Course completion" || record.kind === "Workshop attendance";
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Network Security and Firewall Operations",
    organization: "GM University · SDTCD Cell",
    date: "July 17, 2026 · Semester 4 · Academic Year 2025–26",
    start: "2026-07-17",
    kind: "Course completion",
    credentialUrl: "/certifications/Network-Security-and-Firewall-Operations.pdf",
  },
  {
    title: "Innovation Workshop 2026",
    organization: "GM University · InUnity — Innovation for Community",
    date: "March 24–28, 2026",
    start: "2026-03-24",
    kind: "Workshop attendance",
    credentialUrl: "/certifications/Innovation-Week.pdf",
  },
  {
    title: "Fundamentals of Cybersecurity (Stage 1)",
    organization: "GM University · SDTCD Cell",
    date: "February 17, 2026 · Semester 3 · Academic Year 2025–26",
    start: "2026-02-17",
    kind: "Course completion",
    credentialUrl: "/certifications/Fundamentals-of-Cybersecurity-Stage-1.pdf",
  },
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
    image: "/certifications/Harsha-BR-Ayush-Habba-IDEA-Hackathon-2026.png",
  },
  {
    title: "Mini Hackathon — Innovation Ignite Symposium",
    organization: "Shridevi Institute of Engineering and Technology",
    date: "November 11, 2025 · Tumakuru",
    start: "2025-11-11",
    kind: "Hackathon participation",
    credentialUrl: "/certifications/Mini-Hackathon.pdf",
    image: "/certifications/Mini-Hackathon.png",
  },
  {
    title: "CodeClash Hackathon 2025",
    organization: "GeeksforGeeks",
    date: "October 13, 2025 · GM University Campus",
    start: "2025-10-13",
    kind: "Hackathon participation",
    credentialUrl: "/certifications/Harsha-BR-GFG-CodeClash-2025.pdf",
    image: "/certifications/Harsha-BR-GFG-CodeClash-2025.png",
  },
  {
    title: "Ideathon 2025 — National Level Idea Pitching Contest",
    organization: "Bangalore Institute of Technology · Robo Cell",
    date: "September 29, 2025",
    start: "2025-09-29",
    kind: "Competition participation",
    credentialUrl: "/certifications/Harsha-BR-BIT-Ideathon-2025.pdf",
  },
  {
    title: "Gemini for Bharat Challenge",
    organization: "Sattva Human",
    date: "December 12, 2026",
    start: "2026-12-12",
    kind: "Competition participation",
    credentialUrl: "/certifications/Gemini-for-Bharat.pdf",
    image: "/certifications/Gemini-for-Bharat.png",
  },
];
