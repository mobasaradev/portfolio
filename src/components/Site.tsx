import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { profile, type ProjectLink } from "@/content";

/** Only show resume buttons once the PDF has been added to /public. */
const hasResume = fs.existsSync(path.join(process.cwd(), "public", profile.resumeUrl));

export const pad = (n: number) => String(n + 1).padStart(2, "0");

export function Arrow({ dir = "up" }: { dir?: "up" | "right" | "left" }) {
  const rotate = dir === "right" ? 45 : dir === "left" ? -135 : 0;
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="nav">
      <Link href="/" className="nav__logo">
        Mobasara<span>.</span>
      </Link>
      <nav className="nav__links" aria-label="Primary">
        <Link href="/#about">About</Link>
        <Link href="/#work">Experience</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#skills">Skills</Link>
      </nav>
      <div className="nav__actions">
        {hasResume && (
          <a href={profile.resumeUrl} download className="btn btn--ghost nav__resume">
            Resume <Arrow dir="right" />
          </a>
        )}
        <a href={`mailto:${profile.email}`} className="btn btn--dark">
          Get in touch <Arrow />
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="panel panel--dark footer" id="contact">
      <span className="eyebrow eyebrow--light">/ Contact</span>
      <h2 className="display footer__title">
        Let&apos;s build <br />
        <span className="footer__accent">something</span>
      </h2>

      <div className="footer__grid">
        <a href={`mailto:${profile.email}`} className="footer__email">
          {profile.email} <Arrow />
        </a>
        <ul className="footer__links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow />
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <Arrow />
            </a>
          </li>
          {hasResume && (
            <li>
              <a href={profile.resumeUrl} download>
                Resume <Arrow />
              </a>
            </li>
          )}
        </ul>
      </div>

      <div className="footer__bottom">
        <span>© 2026 {profile.name}</span>
        <span>Flutter Developer · Android &amp; iOS</span>
      </div>
    </footer>
  );
}

export function StoreLinks({ links, small = false }: { links: ProjectLink[]; small?: boolean }) {
  if (links.length === 0) return null;
  return (
    <div className={`store-links${small ? " store-links--sm" : ""}`}>
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn--ghost">
          {l.label} <Arrow />
        </a>
      ))}
    </div>
  );
}
