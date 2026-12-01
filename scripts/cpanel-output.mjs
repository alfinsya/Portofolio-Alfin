import { constants } from "node:fs";
import { copyFile, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

export async function finalizeCpanelExport(output, origin) {
  async function filesIn(directory) {
    const files = [];
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) files.push(...await filesIn(file));
      else files.push(file);
    }
    return files;
  }

  async function normalizeSegments(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const child = path.join(directory, entry.name);
      if (!entry.name.startsWith("__next.")) {
        await normalizeSegments(child);
        continue;
      }
      // Next's Windows exporter passes backslashes to a slash-only encoder,
      // creating __next.work/$d$slug/__PAGE__.txt instead of the flat filename
      // requested by the browser. Normalize the export, leaving dependencies
      // and navigation behavior unchanged. Linux exports are already flat.
      for (const file of await filesIn(child)) {
        const relative = path.relative(directory, file);
        const flatName = relative.split(path.sep).join(".");
        await copyFile(file, path.join(directory, flatName), constants.COPYFILE_EXCL);
      }
      await rm(child, { recursive: true });
    }
  }
  await normalizeSegments(output);

  // Extensionless metadata images need an image filename on a static host.
  for (const file of await filesIn(output)) {
    if (path.basename(file) === "opengraph-image") {
      await rename(file, `${file}.png`);
    } else if (/\.(html|txt|js|xml)$/.test(file)) {
      const content = await readFile(file, "utf8");
      const updated = content.replace(/\/opengraph-image(?![\w.-])/g, "/opengraph-image.png");
      if (updated !== content) await writeFile(file, updated);
    }
  }

  const projects = (await readdir(path.join(output, "work"), { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => `/work/${entry.name}/`);
  const routes = ["/", ...projects];
  const urls = ["", "/id"].flatMap((prefix) => routes.map((route) =>
    `  <url><loc>${origin}${prefix}${route}</loc></url>`,
  ));
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  await writeFile(path.join(output, "sitemap.xml"), sitemap);
  await writeFile(path.join(output, "id/sitemap.xml"), sitemap);
  await writeFile(
    path.join(output, ".htaccess"),
    "Options -Indexes -MultiViews\nDirectoryIndex index.html\nErrorDocument 404 /404.html\n",
  );
}
