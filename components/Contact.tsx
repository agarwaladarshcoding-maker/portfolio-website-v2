import React, { useState } from "react";
import { person } from "../content/data";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(person.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <footer id="contact" className="mt-24 py-14 border-t border-line">
      <Reveal>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">I have got just what you need. Let&apos;s talk.</h2>
        <div className="flex flex-wrap gap-2">
          <a className="btn btn-primary break-all" href={`mailto:${person.email}`}>{person.email}</a>
          <button type="button" className="btn" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
          <a className="btn" href={`tel:${person.phone.replace(/\s/g, "")}`}>{person.phone}</a>
        </div>
        <p className="text-muted mt-6">{person.address}</p>
      </Reveal>
    </footer>
  );
}
