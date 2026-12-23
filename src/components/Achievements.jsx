import { Award } from "lucide-react";
import Section from "./Section";
import { achievements } from "../data";
export default function Achievements() {
  return (
    <Section id="achievements" title="Certifications and achievements">
      <div className="grid">
        {achievements.length === 0 && <div className="card glass"><Award className="accent" /><p>New certifications and achievements will appear here.</p></div>}
        {achievements.map((a) => <article className="card glass" key={a.title}><Award className="accent" /><h3>{a.title}</h3><p>{a.detail}</p></article>)}
      </div>
    </Section>
  );
}
