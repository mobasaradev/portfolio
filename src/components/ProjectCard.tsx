import Link from "next/link";
import { Arrow, StoreLinks, pad } from "@/components/Site";
import type { Project } from "@/content";

/** Project card used on the homepage and on /projects. */
export default function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  return (
    <article className="card reveal">
      <div className="card__top">
        <span className="card__num">{pad(index)}</span>
        <span className="tag">{p.tag}</span>
      </div>
      <h3 className="display card__name">{p.name}</h3>
      <p className="card__kind">{p.kind}</p>
      <ul className="slashes slashes--sm">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <ul className="chips" aria-label="Stack">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="card__actions">
        <Link href={`/projects/${p.slug}`} className="btn btn--dark">
          Read case study <Arrow dir="right" />
        </Link>
        <StoreLinks links={p.links} />
      </div>
    </article>
  );
}
