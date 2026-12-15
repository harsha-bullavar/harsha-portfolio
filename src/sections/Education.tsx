import { BookOpen, ChartNoAxesColumn, GraduationCap, MapPin, School } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { educationEntries } from "../data/portfolio";
import "./Education.css";

// Scores and school record come from the Education rows in Harsha_Resume.pdf.
// Keep the additional school details local to this section.
const records = [
  { ...educationEntries.find(entry => entry.qualification === "Bachelor of Technology")!, category: "Undergraduate", icon: GraduationCap,
    location: "Davanagere", score: "7.40", art: "campus" },
  { ...educationEntries.find(entry => entry.qualification === "Pre-University Course")!, category: "Pre-University", icon: BookOpen,
    location: "Davangere", score: "82.83%", art: "science" },
  { qualification: "SSLC / 10th Grade", branch: "", duration: "June 2012 – April 2022",
    institution: "Smt. Anusuya Memorial Chandrashekarayya Memorial School",
    category: "Secondary", icon: School, location: "Davanagere", score: "89.92%", art: "books" },
];

function AcademicArt({ art }: { art: string }) {
  return (
    <div className="academic-art" aria-hidden="true">
      <svg viewBox="0 0 220 180" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <circle cx="110" cy="90" r="78" opacity=".32" strokeDasharray="2 5" />
        <circle cx="110" cy="90" r="69" opacity=".27" />
        {art === "campus" ? (
          <>
            <path d="M27 71 110 26l83 45H27Zm15 5h136v6H42zM38 134h144v7H38zM30 146h160v6H30z" />
            <path d="M53 63l57-30 57 30z" opacity=".65" />
            <circle cx="110" cy="51" r="6" />
            {[50, 78, 106, 134, 162].map(x => (
              <path key={x} transform={`translate(${x} 83)`} d="M-3 0h14v5H-3zM0 5v40h8V5M4 9v32M-3 45h14v6H-3z" />
            ))}
          </>
        ) : art === "science" ? (
          <>
            {[0, 60, 120].map(angle => (
              <ellipse key={angle} cx="110" cy="90" rx="81" ry="31" transform={`rotate(${angle} 110 90)`} />
            ))}
            <g fill="currentColor">
              <circle cx="110" cy="90" r="8" /><circle cx="29" cy="90" r="4" />
              <circle cx="151" cy="20" r="4" /><circle cx="151" cy="160" r="4" />
            </g>
          </>
        ) : (
          <>
            <path d="M110 62Q84 40 41 46v82q43-6 69 15 26-21 69-15V46q-43-6-69 16v81Z" />
            <path d="M41 54h-9v83q42-4 78 11 36-15 78-11V54h-9" />
            {[0, 1, 2, 3, 4].map(i => (
              <path key={i} transform={`translate(0 ${i * 11})`} opacity=".66"
                d="M53 65q24-2 45 8M122 73q21-10 45-8" />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-space">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title" id="education-title">Education</h2>
        </Reveal>
        <ol className="academic-timeline mt-7">
          {records.map(({ icon: Icon, ...record }) => (
            <li key={record.institution}>
              <Reveal className="academic-row">
                <p className="academic-period">{record.duration}</p>
                <span className="academic-node" aria-hidden="true" />
                <article>
                  <div className="academic-info">
                    <span><Icon size={16} aria-hidden="true" />{record.category}</span>
                    <h3>{record.qualification}</h3>
                    {record.branch && <p>{record.branch}</p>}
                    <p className="academic-institution">{record.institution.replace(", " + record.location, "")}</p>
                    <p className="academic-location"><MapPin size={15} aria-hidden="true" />{record.location}</p>
                  </div>
                  <div className="academic-score">
                    <span><ChartNoAxesColumn size={17} aria-hidden="true" />{record.score.endsWith("%") ? "Percentage" : "CGPA"}</span>
                    <strong>{record.score}</strong>
                  </div>
                  <AcademicArt art={record.art} />
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
