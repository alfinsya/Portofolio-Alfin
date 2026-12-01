import { spawnSync } from "node:child_process";
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { finalizeCpanelExport } from "./cpanel-output.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "cpanel-dist");
const workspace = await mkdtemp(path.join(root, ".cpanel-build-"));
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://alfinsyawalan.jabarinfo.id",
);
if (siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) URL.");
}
const origin = siteUrl.origin;

// Each locale is exported independently. Only these disposable copies replace
// server cookies/actions; the original Next.js server application is preserved.
const languageServer = `import type { Language } from "./language";
export async function getLanguage(): Promise<Language> {
  return process.env.PORTFOLIO_STATIC_LANGUAGE === "id" ? "id" : "en";
}
`;
const languageAction = `import { isLanguage, languageCookie, type Language } from "@/lib/language";

export async function changeLanguage(language: Language) {
  if (!isLanguage(language)) throw new Error("Unsupported language");
  document.cookie = languageCookie + "=" + language + "; Path=/; SameSite=Lax; Max-Age=31536000";
  const current = new URL(window.location.href);
  const route = current.pathname.replace(/^\\/id(?=\\/|$)/, "") || "/";
  current.pathname = language === "id" ? "/id" + route : route;
  window.location.assign(current.href);
}
`;
const languageInit = `(function(){try{if(document.cookie.split(';').some(function(c){return c.trim()==='portfolio-language=id'})&&!/^\\/id(?:\\/|$)/.test(location.pathname)){location.replace('/id'+location.pathname+location.search+location.hash)}}catch(e){}})()`;

function replaceOnce(source, before, after, file) {
  if (source.split(before).length !== 2) {
    throw new Error(`Expected one static-export insertion point in ${file}`);
  }
  return source.replace(before, after);
}

const excludedPublic = new Set([
  "images/alfin-syawalan.png",
  "images/profile-placeholder.jpg",
]);

async function exportLanguage(language) {
  const stage = path.join(workspace, language);
  await mkdir(stage);
  for (const name of [
    "src",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "postcss.config.mjs",
    "fp alfin.png",
  ]) {
    await cp(path.join(root, name), path.join(stage, name), { recursive: true });
  }
  await cp(path.join(root, "public"), path.join(stage, "public"), {
    recursive: true,
    filter: (file) => {
      const relative = path.relative(path.join(root, "public"), file).split(path.sep).join("/");
      return !excludedPublic.has(relative) && !file.endsWith(".md") && path.basename(file) !== ".gitkeep";
    },
  });
  await writeFile(path.join(stage, "src/lib/language-server.ts"), languageServer);
  await writeFile(path.join(stage, "src/app/actions/language.ts"), languageAction);
  for (const name of ["sitemap.ts", "robots.ts", "opengraph-image.tsx"]) {
    const file = path.join(stage, "src/app", name);
    const source = await readFile(file, "utf8");
    await writeFile(file, `${source}\nexport const dynamic = "force-static";\n`);
  }

  const config = replaceOnce(
    await readFile(path.join(root, "next.config.ts"), "utf8"),
    "export default nextConfig;",
    `nextConfig.output = "export";
nextConfig.trailingSlash = true;
nextConfig.basePath = ${JSON.stringify(language === "id" ? "/id" : "")};
nextConfig.images = { ...nextConfig.images, unoptimized: true };
nextConfig.turbopack = { ...nextConfig.turbopack, root: ${JSON.stringify(root)} };
export default nextConfig;`,
    "next.config.ts",
  );
  await writeFile(path.join(stage, "next.config.ts"), config);

  let layout = await readFile(path.join(stage, "src/app/layout.tsx"), "utf8");
  // Explicit canonical URLs distinguish the exported language variants.
  layout = replaceOnce(
    layout,
    'alternates: { canonical: "/" }',
    `alternates: { canonical: ${JSON.stringify(language === "id" ? "/id/" : "/")} }`,
    "src/app/layout.tsx",
  );
  if (language === "en") {
    layout = replaceOnce(
      layout,
      "<script dangerouslySetInnerHTML={{ __html: themeInit }} />",
      `<script dangerouslySetInnerHTML={{ __html: themeInit }} />\n        <script dangerouslySetInnerHTML={{ __html: ${JSON.stringify(languageInit)} }} />`,
      "src/app/layout.tsx",
    );
  }
  await writeFile(path.join(stage, "src/app/layout.tsx"), layout);
  const projectPath = path.join(stage, "src/app/work/[slug]/page.tsx");
  const projectPage = replaceOnce(
    await readFile(projectPath, "utf8"),
    "canonical: `/work/${project.id}`",
    `canonical: \`${language === "id" ? "/id" : ""}/work/\${project.id}/\``,
    "src/app/work/[slug]/page.tsx",
  );
  await writeFile(projectPath, projectPage);

  console.log(`\nExporting ${language.toUpperCase()} for cPanel...`);
  const build = spawnSync(
    process.execPath,
    [path.join(root, "node_modules/next/dist/bin/next"), "build", stage],
    {
      cwd: root,
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_PUBLIC_SITE_URL: origin,
        PORTFOLIO_STATIC_LANGUAGE: language,
      },
    },
  );
  if (build.error || build.status !== 0) {
    throw build.error || new Error(`${language} static export failed (${build.status}).`);
  }
  return path.join(stage, "out");
}

try {
  const english = await exportLanguage("en");
  const indonesian = await exportLanguage("id");
  const assembled = path.join(workspace, "assembled");
  await cp(english, assembled, { recursive: true });
  await cp(indonesian, path.join(assembled, "id"), { recursive: true });

  await finalizeCpanelExport(assembled, origin);
  // Replace only this builder's fixed output under the selected checkout.
  if (path.dirname(output) !== root || path.basename(output) !== "cpanel-dist") {
    throw new Error("Refusing an unexpected export output path.");
  }
  await rm(output, { recursive: true, force: true });
  await rename(assembled, output);
  console.log(`\nStatic cPanel site: ${output}\nProduction origin: ${origin}`);
} finally {
  if (path.dirname(workspace) === root && path.basename(workspace).startsWith(".cpanel-build-")) {
    await rm(workspace, { recursive: true, force: true });
  }
}
