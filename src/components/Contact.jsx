import { useState } from "react";
import Section from "./Section";
import Socials from "./Socials";
import { profile } from "../data";

export default function Contact() {
  const [note, setNote] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (Object.values(f).some((v) => !v.trim())) return setNote("Please fill in every field.");
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
    setNote("Your email app should open. Press send there to deliver the message.");
  };
  return (
    <Section id="contact" title="Contact me">
      <div className="grid">
        <div className="card glass">
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><a href={profile.github} target="_blank" rel="noreferrer">{profile.github}</a></p>
          <p><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a></p>
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <Socials />
        </div>
        <form className="card glass" onSubmit={submit}>
          <input name="name" placeholder="Name" aria-label="Name" required />
          <input name="email" type="email" placeholder="Email" aria-label="Email" required />
          <input name="subject" placeholder="Subject" aria-label="Subject" required />
          <textarea name="message" rows="5" placeholder="Message" aria-label="Message" required />
          <button className="btn">Open in email app</button>
          <p role="status">{note}</p>
        </form>
      </div>
    </Section>
  );
}
