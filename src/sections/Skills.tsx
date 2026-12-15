import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { projectUsage, skillCategories } from "../data/skills";
import "./Skills.css";

const desktop = "(min-width: 64rem)";

export function Skills() {
  const [selected, setSelected] = useState(0);
  const [vertical, setVertical] = useState(() => matchMedia(desktop).matches);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = matchMedia(desktop);
    const update = () => setVertical(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const list = tabs.current;
    const tab = list?.children[selected] as HTMLElement | undefined;
    if (!vertical && list && tab) {
      list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
    }
  }, [selected, vertical]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const count = skillCategories.length;
    const keys: Record<string, number> = {
      Home: 0, End: count - 1,
      [vertical ? "ArrowDown" : "ArrowRight"]: (selected + 1) % count,
      [vertical ? "ArrowUp" : "ArrowLeft"]: (selected + count - 1) % count,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current?.querySelectorAll("button")[next].focus();
  }

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-space">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2 id="skills-heading" className="section-title">My technical toolkit</h2>
          <p className="section-subtitle">Explore what I’m learning and where I’ve put it to use.</p>
        </Reveal>
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
          <div ref={tabs} role="tablist" aria-label="Skill categories" className="skill-tabs"
            aria-orientation={vertical ? "vertical" : "horizontal"}>
            {skillCategories.map(({ title, icon: Icon }, index) => (
              <button key={title} type="button" role="tab" id={`skill-tab-${index}`}
                aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
                aria-controls={`skill-panel-${index}`} onClick={() => setSelected(index)} onKeyDown={navigate}>
                <Icon size={18} aria-hidden="true" />{title}
                <ChevronRight size={15} aria-hidden="true" className="ml-auto hidden lg:block" />
              </button>
            ))}
          </div>
          {skillCategories.map(({ title, skills }, index) => (
            <div key={title} id={`skill-panel-${index}`} role="tabpanel" aria-labelledby={`skill-tab-${index}`}
              hidden={selected !== index} tabIndex={0} className="skill-panel min-w-0 rounded-2xl">
              {selected === index && (
                <>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {skills.map(({ name, icon: Icon, description }, order) => (
                      <li key={name} className="skill-card" style={{ animationDelay: order * 40 + "ms" }}>
                        <span><Icon size={21} aria-hidden="true" /></span>
                        <div>
                          <h3 className="font-display text-lg leading-6 font-semibold">{name}</h3>
                          <p className="mt-1 text-sm leading-6 text-(--color-text-secondary)">{description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-7 mb-3 font-display text-xl font-semibold">Used in Projects</h3>
                  <ul className="divide-y divide-(--color-border) rounded-2xl border border-(--color-border) bg-(--color-card)">
                    {projectUsage(skills).map(({ title: project, href, names }) => (
                      <li key={href}>
                        <a href={href} className="skill-project">
                          <strong>{project}</strong>
                          <span>{names.join(" · ")}</span>
                          <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
