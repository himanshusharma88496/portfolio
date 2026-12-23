import { Github, Image } from "lucide-react";
import Section from "./Section";
import { projects } from "../data";
export default function Projects() {
  return (
    <Section id="projects" title="My projects">
      <div className="grid">
        {projects.map((p) => (
          <article className="card glass project" key={p.title}>
            <div className="shot">{p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <Image />}</div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {p.repo
              ? <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
              : <button className="btn ghost" disabled><Github size={18} />Link coming soon</button>}
          </article>
        ))}
      </div>
    </Section>
  );
}
