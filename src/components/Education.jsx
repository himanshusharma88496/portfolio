import { GraduationCap } from "lucide-react";
import Section from "./Section";
import { education as e } from "../data";
export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card glass">
        <GraduationCap className="accent" />
        <h3>{e.degree}</h3><p>{e.branch}</p><p>{e.college}</p><p>{e.years}. {e.graduation}.</p>
      </div>
    </Section>
  );
}
