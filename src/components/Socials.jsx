import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";
export default function Socials() {
  return (
    <div className="row">
      <a className="icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
      <a className="icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
      <a className="icon" href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
    </div>
  );
}
