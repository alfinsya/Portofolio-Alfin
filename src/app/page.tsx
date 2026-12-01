import {
  About,
  Contact,
  Experience,
  Expertise,
  Hero,
  Recognition,
  Work,
} from "@/components/sections";
import { getLanguage } from "@/lib/language-server";
import { getProjects } from "@/lib/project-images";
import { MotionShell } from "@/components/site-shell";

export default async function Home() {
  const language = await getLanguage();
  const projects = getProjects(language);
  return (
    <MotionShell key={language}>
      <main id="main">
        <Hero language={language} />
        <Work language={language} projects={projects} />
        <About language={language} />
        <Expertise language={language} />
        <Experience language={language} />
        <Recognition language={language} />
        <Contact language={language} />
      </main>
    </MotionShell>
  );
}
