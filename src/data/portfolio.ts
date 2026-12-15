export type EducationEntry = {
  start: string;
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
    start: "2024-09",
    duration: "September 2024 – Present",
  },
  {
    institution: "Sri Taralabalu Jagadguru College of Physical Education, Davangere",
    qualification: "Pre-University Course",
    branch: "PCMB",
    start: "2022-06",
    duration: "June 2022 – February 2024",
  },
];

export const contactEmail = "harshabullavarr@gmail.com";

export const portfolioIntroduction =
  "I'm an engineering student interested in technology, software development, problem-solving and continuous learning.";
