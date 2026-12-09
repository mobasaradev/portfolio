import Link from "next/link";
import PixelSphere from "@/components/PixelSphere";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { Arrow, SiteFooter, SiteHeader, pad } from "@/components/Site";
import {
  about,
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  stats,
  workflow,
} from "@/content";

const SKILL_PREVIEW = 4;
const PROJECT_PREVIEW = 4;
const totalSkills = skills.reduce((n, g) => n + g.items.length, 0);

export default function Home() {
  return (
    <>
      <Reveal />

      <SiteHeader />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero__labels">
            <span>Flutter</span>
            <span>Mobile</span>
            <span>AI-DLC</span>
          </div>

          <h1 className="display hero__name">
            <span className="sr-only">{profile.name}, </span>
            {profile.firstName}
          </h1>

          <div className="hero__grid">
            <div className="hero__sphere">
              <PixelSphere />
              <span className="hero__caption">
                <span className="dot" /> Based in Bangladesh · Open to work
              </span>
            </div>

            <div className="hero__copy">
              <p className="h-secondary">
                I build Flutter apps that real people open every day
                <span className="tag tag--inline">{profile.role}</span>
              </p>
              <p className="lead">
                Production Android &amp; iOS apps for multi-vendor eCommerce,
                ride-sharing and mobile banking — from first commit to App
                Store release.
              </p>
              <div className="hero__actions">
                <a href="#projects" className="btn btn--dark">
                  See selected work <Arrow />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
                  GitHub <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="about">
            <aside className="about__aside reveal">
              <span className="eyebrow">/ About</span>
              <dl className="about__facts">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="about__main">
              <p className="h-secondary about__headline reveal">{about.headline}</p>
              <div className="about__body reveal">
                {about.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="panel panel--dark stats" aria-label="Highlights">
          <h2 className="display stats__title reveal">
            Shipped, <br /> not shelved
          </h2>
          <div className="stats__grid">
            {stats.map((s) => (
              <div key={s.label} className="stat reveal">
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="work" className="section">
          <div className="section__head reveal">
            <span className="eyebrow">/ Experience</span>
            <h2 className="display h-display">Where I&apos;ve worked</h2>
          </div>

          <ol className="rows">
            {experience.map((job, i) => (
              <li key={job.company} className="row reveal">
                <span className="row__num">{pad(i)}</span>
                <div className="row__title">
                  <h3 className="h-secondary-sm">{job.company}</h3>
                  <p className="row__role">{job.role}</p>
                  <p className="row__period">{job.period}</p>
                </div>
                <ul className="slashes">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="section">
          <div className="section__head reveal">
            <span className="eyebrow">/ How I work</span>
            <h2 className="display h-display">AI-driven workflow</h2>
            <p className="lead workflow__lead">
              I apply the AI-Driven Development Life Cycle (AI-DLC) with custom
              agent skills in Claude Code and Gemini (Google Antigravity) to
              speed up code review, automation and QA.
            </p>
          </div>

          <ol className="workflow">
            {workflow.map((step, i) => (
              <li key={step.title} className="wstep reveal">
                <span className="row__num">{pad(i)}</span>
                <h3 className="h-secondary-sm">{step.title}</h3>
                <p className="wstep__detail">{step.detail}</p>
                <ul className="chips" aria-label="Tools">
                  {step.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="section__head reveal">
            <span className="eyebrow">/ Selected Projects</span>
            <h2 className="display h-display">Key work</h2>
          </div>

          <div className="cards">
            {projects.slice(0, PROJECT_PREVIEW).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>

          <div className="skills__more reveal">
            <p className="muted-text">
              {projects.length > PROJECT_PREVIEW
                ? `${projects.length - PROJECT_PREVIEW} more projects, each with a full case study.`
                : "See every project in one place, each with a full case study."}
            </p>
            <Link href="/projects" className="btn btn--dark">
              View all projects <Arrow dir="right" />
            </Link>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section__head reveal">
            <span className="eyebrow">/ Core Capabilities</span>
            <h2 className="display h-display">Toolkit</h2>
          </div>

          <ol className="skills">
            {skills.slice(0, SKILL_PREVIEW).map((s, i) => (
              <li key={s.title} className="skill reveal">
                <span className="row__num">{pad(i)}</span>
                <h3 className="h-secondary-sm">{s.title}</h3>
                <p className="skill__items">
                  {s.items.map((item, j) => (
                    <span key={item}>
                      {item}
                      {j < s.items.length - 1 && <i aria-hidden="true"> / </i>}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>

          <div className="skills__more reveal">
            <p className="muted-text">
              {skills.length - SKILL_PREVIEW} more areas · {totalSkills} skills in total,
              each with where and how I&apos;ve used it.
            </p>
            <Link href="/skills" className="btn btn--dark">
              View all skills <Arrow dir="right" />
            </Link>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section edu">
          <div className="edu__col reveal">
            <span className="eyebrow">/ Education</span>
            <h3 className="h-secondary-sm">{education.degree}</h3>
            <p className="muted-text">{education.school}</p>
          </div>
          <div className="edu__col reveal">
            <span className="eyebrow">/ Certification</span>
            {certifications.map((c) => (
              <p key={c.title} className="edu__cert">
                <strong>{c.issuer}</strong> — {c.title}
              </p>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
