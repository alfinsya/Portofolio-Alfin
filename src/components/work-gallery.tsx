"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  projectFilters,
  type ProjectFilter,
  type Project,
} from "@/data/portfolio";
import { useLanguage } from "./language-provider";
import { ProjectVisual } from "./visuals/project-visual";
import { TiltSurface } from "./motion/surfaces";
import { TransitionLink } from "./motion/page-transition";
import { ProjectRail } from "./project-rail";

export function WorkGallery({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const gallery = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".project-card").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 35 },
            {
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 95%", once: true },
            },
          );
        });
      });
      return () => media.revert();
    }, gallery);
    return () => context.revert();
  }, [filter]);
  const selected = projects.filter(
    (project) => filter === "All" || project.groups.includes(filter),
  );
  const featured = selected.filter((project) => project.featured);
  const supporting = selected.filter((project) => !project.featured);
  return (
    <div ref={gallery}>
      <div
        className="work-filters"
        role="group"
        aria-label={t("Filter projects")}
      >
        {projectFilters.map((category) => (
          <button
            key={t(category)}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {t(category)}
          </button>
        ))}
        <span className="mono" role="status">
          {selected.length} {t("PROJECTS")}
        </span>
      </div>
      {featured.length > 0 && (
        <ProjectRail
          key={`${filter}-featured`}
          label="Featured projects"
          className="project-showcase"
        >
          {featured.map((project) => (
            <article
              className={`project-card project-card-${project.kind}`}
              key={project.id}
              data-project-id={project.id}
            >
              <div className="project-stage">
                <TiltSurface>
                  <ProjectVisual project={project} />
                </TiltSurface>
                <TransitionLink
                  href={`/work/${project.id}`}
                  className="project-open"
                  aria-label={`${t("Explore")} ${project.title}`}
                  data-cursor="view"
                >
                  <ArrowUpRight size={24} strokeWidth={1.2} />
                </TransitionLink>
              </div>
              <div className="project-info">
                <span className="project-number mono">/{project.number}</span>
                <div className="project-title-block">
                  <span className="project-category mono">
                    {project.category}
                  </span>
                  <h3>
                    <TransitionLink
                      href={`/work/${project.id}`}
                      data-cursor="view"
                    >
                      {project.shortTitle}
                    </TransitionLink>
                  </h3>
                  <p>{project.summary}</p>
                  <span className="project-status mono">{project.status}</span>
                </div>
                <TransitionLink
                  href={`/work/${project.id}`}
                  className="case-link"
                  aria-label={`${t("Read")} ${project.title} ${t("project details")}`}
                >
                  <ArrowRight size={22} />
                </TransitionLink>
              </div>
              <ul className="project-tools mono">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
          ))}
        </ProjectRail>
      )}
      {supporting.length > 0 && (
        <div className="more-projects">
          <div className="more-projects-heading">
            <h3>{t("More projects & explorations.")}</h3>
            <span className="mono">
              {String(supporting.length).padStart(2, "0")} /{" "}
              {t("SUPPORTING WORK")}
            </span>
          </div>
          <ProjectRail
            key={`${filter}-supporting`}
            label="Supporting projects"
            className="supporting-projects-rail"
          >
            {supporting.map((project) => (
              <TransitionLink
                href={`/work/${project.id}`}
                className="supporting-project"
                key={project.id}
              >
                <span className="mono">/{project.number}</span>
                <div>
                  <h4>{project.shortTitle}</h4>
                  <p>{project.summary}</p>
                </div>
                <span className="supporting-status mono">{project.status}</span>
                <ArrowUpRight size={22} strokeWidth={1.2} />
              </TransitionLink>
            ))}
          </ProjectRail>
        </div>
      )}
    </div>
  );
}
