import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { Arrow, SiteFooter, SiteHeader, StoreLinks, pad } from "@/components/Site";
import { projects } from "@/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} case study — Mobasara Khatun`,
    description: project.overview[0],
  };
}

export default function ProjectPage({ params }: Props) {
  // Header and footer are shared by every case study, so they stay in the
  // prefetched shell. Only the project content reads `params` (inside Suspense).
  // Unknown slugs render the not-found UI; Next.js adds a noindex tag for them.
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<CaseSkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}

function CaseSkeleton() {
  return (
    <main className="skillpage case" aria-busy="true">
      <Link href="/#projects" className="back">
        <Arrow dir="left" /> All projects
      </Link>
      <div className="case__skeleton" />
    </main>
  );
}

async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Company", value: project.company },
    { label: "Role", value: project.role },
    { label: "Period", value: project.period },
    { label: "Platforms", value: "Android & iOS" },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const sections = [
    {
      title: "Overview",
      body: (
        <div className="case__paras">
          {project.overview.map((para) => (
            <p key={para} className="case__text">
              {para}
            </p>
          ))}
        </div>
      ),
    },
    {
      title: "Apps",
      body: (
        <ul className="chips chips--lg">
          {project.apps.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "What I built",
      body: (
        <ul className="slashes">
          {project.built.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Stack",
      body: (
        <dl className="stackgroups">
          {project.techStack.map((g) => (
            <div key={g.group} className="stackgroup">
              <dt>{g.group}</dt>
              <dd>
                <ul className="chips chips--lg">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <>
      {/* Mounted with the streamed content so it can see the .reveal elements */}
      <Reveal />

      <main className="skillpage case">
        <Link href="/#projects" className="back">
          <Arrow dir="left" /> All projects
        </Link>

        <section className="skillpage__hero">
          <div className="case__top">
            <span className="eyebrow">/ Case study {pad(index)}</span>
            <span className="tag">{project.tag}</span>
          </div>
          <h1 className="display case__title">{project.name}</h1>
          <p className="h-secondary case__kind">{project.kind}</p>

          <dl className="case__facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <StoreLinks links={project.links} />
        </section>

        {project.results && (
          <section className="panel panel--dark stats case__results" aria-label="Results">
            <h2 className="display stats__title reveal">Results</h2>
            <div className="stats__grid">
              {project.results.map((r) => (
                <div key={r.label} className="stat reveal">
                  <span className="stat__value">{r.value}</span>
                  <span className="stat__label">{r.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {sections.map((s, i) => (
          <section key={s.title} className="sgroup case__section">
            <div className="sgroup__aside reveal">
              <span className="row__num">{pad(i)}</span>
              <h2 className="h-secondary sgroup__title">{s.title}</h2>
            </div>
            <div className="case__body reveal">{s.body}</div>
          </section>
        ))}

        <nav className="case__pager" aria-label="More projects">
          <Link href={`/projects/${prev.slug}`} className="case__pager-link">
            <span>
              <Arrow dir="left" /> Previous
            </span>
            <strong className="display">{prev.name}</strong>
          </Link>
          <Link href={`/projects/${next.slug}`} className="case__pager-link case__pager-link--next">
            <span>
              Next <Arrow dir="right" />
            </span>
            <strong className="display">{next.name}</strong>
          </Link>
        </nav>
      </main>
    </>
  );
}
