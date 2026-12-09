import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Arrow, SiteFooter, SiteHeader, pad } from "@/components/Site";
import { profile, skillGroups } from "@/content";

export const metadata: Metadata = {
  title: "Skills — Mobasara Khatun",
  description:
    "Every skill in detail: Flutter, Dart, Riverpod, GetX, Firebase, Socket.IO, CI/CD, AI-DLC and more, with where each one was used.",
};

const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0);

export default function SkillsPage() {
  return (
    <>
      <Reveal />
      <SiteHeader />

      <main className="skillpage">
        <Link href="/#skills" className="back">
          <Arrow dir="left" /> Back to home
        </Link>

        <section className="skillpage__hero">
          <span className="eyebrow">/ Skills in detail</span>
          <h1 className="display skillpage__title">Toolkit</h1>

          <div className="skillpage__intro">
            <p className="lead">
              What I work with, and where I&apos;ve actually used it — from Flutter
              and state management to real-time features, release pipelines and
              an AI-driven development workflow.
            </p>
            <dl className="skillpage__counts">
              <div>
                <dt>Areas</dt>
                <dd>{String(skillGroups.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt>Skills</dt>
                <dd>{totalSkills}</dd>
              </div>
            </dl>
          </div>

          <nav className="skillpage__index" aria-label="Skill areas">
            {skillGroups.map((g, i) => (
              <a key={g.id} href={`#${g.id}`}>
                <span>{pad(i)}</span> {g.title}
              </a>
            ))}
          </nav>
        </section>

        {skillGroups.map((g, i) => (
          <section key={g.id} id={g.id} className="sgroup">
            <div className="sgroup__aside reveal">
              <span className="row__num">{pad(i)}</span>
              <h2 className="h-secondary sgroup__title">{g.title}</h2>
              <p className="muted-text">{g.intro}</p>
              <span className="tag">{g.items.length} skills</span>
            </div>

            <ul className="sgroup__list">
              {g.items.map((s) => (
                <li key={s.name} className="sitem reveal">
                  <h3 className="h-secondary-sm">{s.name}</h3>
                  <p className="sitem__detail">{s.detail}</p>
                  {s.usedAt.length > 0 && (
                    <div className="sitem__used">
                      <span>Used at</span>
                      <ul className="chips">
                        {s.usedAt.map((u) => (
                          <li key={u}>{u}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="skillpage__cta reveal">
          <p className="h-secondary">Need these skills on your team?</p>
          <div className="hero__actions">
            <a href={`mailto:${profile.email}`} className="btn btn--dark">
              Get in touch <Arrow />
            </a>
            <Link href="/#projects" className="btn btn--ghost">
              See projects <Arrow dir="right" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
