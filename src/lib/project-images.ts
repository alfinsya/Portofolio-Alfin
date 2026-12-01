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
    const findImage = (name: string) => {
      for (const extension of ["png", "jpg", "jpeg", "webp"]) {
        const url = `/images/projects/${name}.${extension}`;
        const file = path.join(process.cwd(), "public", url);
        if (existsSync(file) && statSync(file).isFile()) {
          return `${url}?v=${statSync(file).mtimeMs}`;
        }
      }
      return null;
    };
    const primary = findImage(project.id);
    if (primary) {
      const screenshots = [primary];
      for (let index = 2; index <= 20; index++) {
        const image = findImage(`${project.id}${index}`);
        if (image) screenshots.push(image);
      }
      return {
        ...localized,
        screenshot: primary,
        screenshots,
        screenshotAlt: `${localized.shortTitle} — ${language === "id" ? "dokumentasi proyek" : "project documentation"}`,
      };
    }
    return localized;
  });
}
