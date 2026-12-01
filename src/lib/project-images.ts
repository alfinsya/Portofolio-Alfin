import "server-only";
import { projects, type Project } from "@/data/projects";
import { localizeProject } from "@/data/localized-content";
import type { Language } from "./language";

/** Keep the original interactive previews unless an image is explicitly set. */
export function getProjects(language: Language): Project[] {
  return projects.map((project) => localizeProject(project, language));
}
