import type { MetadataRoute } from "next";
import { profile, projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = (profile.siteUrl ?? process.env.NEXT_PUBLIC_SITE_URL)?.replace(
    /\/$/,
    "",
  );
  if (!origin) return [];
  return [
    { url: origin, priority: 1 },
    ...projects.map((project) => ({
      url: `${origin}/work/${project.id}`,
      priority: 0.8,
    })),
  ];
}
