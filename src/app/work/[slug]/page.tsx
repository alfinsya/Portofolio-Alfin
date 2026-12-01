import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { getLanguage } from "@/lib/language-server";
import { getProjects } from "@/lib/project-images";
import { translator } from "@/data/translations";
import { ProjectVisual } from "@/components/visuals";
import { MotionShell } from "@/components/site-shell";
import { TransitionLink } from "@/components/motion/page-transition";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const language = await getLanguage();
  const t = translator(language);
  const project = getProjects(language).find((entry) => entry.id === slug);
  if (!project) return { title: t("Project not found") };
  return {
    title: project.title,
    description: project.description,
    ...(profile.siteUrl || process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: `/work/${project.id}` } }
      : {}),
    openGraph: {
      title: `${project.title} | Alfin Syawalan`,
      description: project.summary,
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Alfin Syawalan — Software Engineering, AI Engineering, and Data Analytics",
        },
      ],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const language = await getLanguage();
  const t = translator(language);
  const projects = getProjects(language);
  const index = projects.findIndex((entry) => entry.id === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  return (
    <MotionShell key={language}>
      <main id="main" className="case-page">
        <Link href="/#work" className="case-back mono">
          <ArrowLeft size={14} />
          {t("BACK TO SELECTED WORK")}
        </Link>
        <div className="case-eyebrow mono" data-hero>
          <span>
            {t("PROJECT")} / {project.number}
          </span>
          <span>{project.category}</span>
        </div>
        <h1 className="case-title" data-hero>
          {project.title}
        </h1>
        <p className="case-summary" data-hero>
          {project.summary}
        </p>
        <div className="case-context mono" data-hero>
          <span>{project.organization}</span>
          {project.period && <span>{project.period}</span>}
          <span>{project.status}</span>
        </div>
        <div className="case-art" data-hero>
          <ProjectVisual project={project} priority />
          {!project.screenshot && (
            <p className="case-art-note mono">
              {t(
                "ILLUSTRATIVE DEMO · NOT PROJECT RESULTS. NO LIVE OR PRIVATE DATA IS SHOWN.",
              )}
            </p>
          )}
        </div>
        <div className="case-content-grid">
          <aside className="case-sidebar" aria-label={t("Project information")}>
            <div className="case-sidebar-block">
              <h2 className="mono">{t("TECH STACK & DISCIPLINES")}</h2>
              <ul className="case-tool-list">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
            <div className="case-sidebar-block">
              <h2 className="mono">{t("MY CONTRIBUTION")}</h2>
              <p>{project.contribution}</p>
            </div>
            {(project.liveUrl || project.repositoryUrl) && (
              <div className="case-sidebar-block">
                <h2 className="mono">{t("PROJECT LINKS")}</h2>
                {project.liveUrl && (
                  <a
                    className="case-external-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Live demo")} <ArrowUpRight size={15} />
                  </a>
                )}
                {project.repositoryUrl && (
                  <a
                    className="case-external-link"
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Repository")} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            )}
          </aside>
          <div className="case-prose">
            <section data-reveal>
              <div className="section-label mono">
                <span>01 /</span>
                {t("OVERVIEW")}
              </div>
              <h2>{project.visualLabel}</h2>
              <p>{project.description}</p>
            </section>
            <section data-reveal>
              <div className="section-label mono">
                <span>02 /</span>
                {t("THE CHALLENGE")}
              </div>
              <h2>{t("Why it mattered.")}</h2>
              <p>{project.problem}</p>
            </section>
            <section data-reveal>
              <div className="section-label mono">
                <span>03 /</span>
                {t("DOCUMENTED PROCESS")}
              </div>
              <h2>{t("From problem to implementation.")}</h2>
              <ol className="case-approach">
                {project.approach.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section data-reveal>
              <div className="section-label mono">
                <span>04 /</span>
                {t("AREAS OF FOCUS")}
              </div>
              <h2>{t("Technologies and decisions behind the work.")}</h2>
              <ul className="case-focus">
                {project.focus.map((item) => (
                  <li key={item}>
                    <Plus size={13} strokeWidth={1} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="case-documentation" data-reveal>
              <h2>{t("Outcomes & lessons learned")}</h2>
              <p>{project.outcome}</p>
              <div className="case-status mono">{project.status}</div>
              <h3 className="scope-heading">{t("Scope & limitations")}</h3>
              <p>{project.limitations}</p>
            </section>
          </div>
        </div>
        <TransitionLink
          href={`/work/${nextProject.id}`}
          className="next-project"
          data-reveal
          data-cursor="view"
        >
          <div>
            <span className="mono">
              {t("KEEP EXPLORING")} / {nextProject.number}
            </span>
            <h2>{nextProject.shortTitle}</h2>
          </div>
          <ArrowUpRight strokeWidth={1} />
        </TransitionLink>
      </main>
    </MotionShell>
  );
}
