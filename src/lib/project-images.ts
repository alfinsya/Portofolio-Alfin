import "server-only";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { projects, type Project } from "@/data/projects";
import { localizeProject } from "@/data/localized-content";
import type { Language } from "./language";

/** Owner-supplied images replace concept demos when the named asset exists. */
export function getProjects(language: Language): Project[] {
  return projects.map((project) => {
    const localized = localizeProject(project, language);
    if (project.screenshot) return localized;
    for (const extension of ["png", "jpg", "jpeg", "webp"]) {
      const url = `/images/projects/${project.id}.${extension}`;
      const file = path.join(process.cwd(), "public", url);
      if (existsSync(file) && statSync(file).isFile()) {
        // A replacement gets a new image URL, avoiding an old optimized-image cache.
        return {
          ...localized,
          screenshot: `${url}?v=${statSync(file).mtimeMs}`,
          screenshotAlt: `${localized.shortTitle} — ${language === "id" ? "dokumentasi proyek" : "project documentation"}`,
        };
      }
    }
    return localized;
  });
}
