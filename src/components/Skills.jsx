import { Code2, Monitor, Cpu, Brain } from "lucide-react";
import Section from "./Section";
import { skills } from "../data";
const icons = [Code2, Monitor, Cpu, Brain];
export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid">
        {skills.map(([group, items], i) => {
          const Icon = icons[i];
          return (
            <article className="card glass" key={group}>
              <Icon className="accent" /><h3>{group}</h3>
              <ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
