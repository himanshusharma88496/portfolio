import { ArrowUp } from "lucide-react";
import { profile, links } from "../data";
import Socials from "./Socials";
export default function Footer() {
  return (
    <footer>
      <strong>{profile.name}</strong>
      <div className="row">{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</div>
      <Socials />
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a className="icon top" href="#home" aria-label="Back to top"><ArrowUp /></a>
    </footer>
  );
}
