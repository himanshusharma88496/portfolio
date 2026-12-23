import { useEffect, useState } from "react";
import { Download, ArrowDown } from "lucide-react";
import { profile, roles } from "../data";
import Socials from "./Socials";

function useTyping(words) {
  const [state, set] = useState({ word: 0, len: 0, del: false });
  const full = words[state.word];
  useEffect(() => {
    const done = !state.del && state.len === full.length;
    const t = setTimeout(() => set((s) => {
      if (done) return { ...s, del: true };
      if (s.del && s.len === 0) return { word: (s.word + 1) % words.length, len: 0, del: false };
      return { ...s, len: s.len + (s.del ? -1 : 1) };
    }), done ? 1400 : state.del ? 40 : 80);
    return () => clearTimeout(t);
  }, [state, full, words]);
  return full.slice(0, state.len);
}

export default function Hero() {
  const typed = useTyping(roles);
  return (
    <section id="home" className="hero">
      <div>
        <h1>{profile.name}</h1>
        <h3>B.Tech CSE | AI &amp; ML Student</h3>
        <p className="typing">{typed}<span className="caret">|</span></p>
        <p>I enjoy programming, exploring artificial intelligence and building projects that solve real problems.</p>
        <div className="row">
          {profile.resume
            ? <a className="btn" href={profile.resume} download><Download size={18} />Download Resume</a>
            : <button className="btn" disabled><Download size={18} />Resume coming soon</button>}
          <a className="btn ghost" href="#projects">Explore Projects<ArrowDown size={18} /></a>
        </div>
        <Socials />
      </div>
      <div className="avatar">
        {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>HS</span>}
      </div>
    </section>
  );
}
