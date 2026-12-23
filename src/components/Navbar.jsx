import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { profile, links } from "../data";
export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav glass">
      <a href="#home" className="brand">{profile.name}</a>
      <ul className={open ? "open" : ""}>
        {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
      </ul>
      <div className="row">
        <button className="icon" onClick={toggle} aria-label="Toggle theme">{theme === "dark" ? <Sun /> : <Moon />}</button>
        <button className="icon burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </nav>
  );
}
