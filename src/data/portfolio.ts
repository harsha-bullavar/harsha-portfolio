export const skillGroups = [
  { title: "Programming Languages", items: ["C", "Python", "SQL"] },
  { title: "Core", items: ["Web Development", "Database Management Systems"] },
  {
    title: "Focus On",
    items: ["Cybersecurity", "Network Security", "System Protection", "SOC Operations", "Blue Team Security", "Digital Forensics & Incident Response"],
  },
];

export type EducationEntry = {
  institution: string;
  qualification: string;
  branch: string;
  duration: string;
  academicDetails?: string;
};

export const educationEntries: EducationEntry[] = [
  {
    institution: "GM University",
    qualification: "Bachelor of Technology",
    branch: "Computer Science Engineering (Information Security)",
    duration: "September 2024 – Present",
  },
  {
    institution: "Sri Taralabalu Jagadguru College of Physical Education, Davangere",
    qualification: "Pre-University Course",
    branch: "PCMB",
    duration: "June 2022 – February 2024",
  },
];

export const contactEmail = "harshabullavarharsha@gmail.com";

export const portfolioIntroduction =
  "I'm an engineering student interested in technology, software development, problem-solving and continuous learning.";
