import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { Arrow, SiteFooter, SiteHeader } from "@/components/Site";
import { projects } from "@/content";

export const metadata: Metadata = {
  title: "Projects — Mobasara Khatun",
  description:
    "Every Flutter project: multi-vendor eCommerce, food delivery, ride-sharing and mobile banking apps for Android and iOS, each with a case study.",
};

export default function ProjectsPage() {
  return (
    <>
      <Reveal />
      <SiteHeader />

      <main className="skillpage">
        <Link href="/#projects" className="back">
          <Arrow dir="left" /> Back to home
        </Link>

        <section className="skillpage__hero">
          <span className="eyebrow">/ All projects</span>
          <h1 className="display skillpage__title">Work</h1>

          <div className="skillpage__intro">
            <p className="lead">
              Production Flutter apps for Android and iOS — multi-vendor
              eCommerce, food delivery, ride-sharing and mobile banking. Open
              any project for the full case study.
            </p>
            <dl className="skillpage__counts">
              <div>
                <dt>Projects</dt>
                <dd>{String(projects.length).padStart(2, "0")}</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="cards projects__grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
