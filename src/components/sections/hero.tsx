import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { getProfile } from "@/data/localized-content";
import { Portrait } from "@/components/portrait";
import { Magnetic, TiltSurface } from "@/components/motion/surfaces";

function NameWord({
  word,
  className = "",
}: {
  word: string;
  className?: string;
}) {
  return (
    <span className={`name-word ${className}`}>
      {Array.from(word).map((character, index) => (
        <span
          key={index}
          data-name-char
          className={character === "." ? "name-punctuation" : undefined}
        >
          {character}
        </span>
      ))}
    </span>
  );
}

export function Hero({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  const profile = getProfile(language);
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-topline mono" data-hero>
        <span>{t("PORTFOLIO / SOFTWARE & INTELLIGENCE")}</span>
        <span>
          {t("BASED IN")} {profile.location.toUpperCase()}{" "}
          <ArrowUpRight size={13} />
        </span>
      </div>
      <div className="hero-layout">
        <div className="hero-copy">
          <div className="profession mono" data-hero>
            <i />
            {profile.title.toUpperCase()}
          </div>
          <h1 id="hero-name" className="hero-name" aria-label="Alfin Syawalan">
            <NameWord word="ALFIN" className="name-first" />
            <NameWord word="SYAWALAN." />
          </h1>
          <p className="hero-tagline" data-hero>
            {profile.tagline}
          </p>
          <p className="hero-introduction" data-hero>
            {profile.introduction}
          </p>
          <div className="hero-cta-row" data-hero>
            <Magnetic>
              <Link href="#work" className="primary-cta">
                {t("Explore my work")} <ArrowDownRight size={19} />
              </Link>
            </Magnetic>
            <span className="mono">
              {t("SOFTWARE.")}
              <br />
              {t("BUILT WITH PURPOSE.")}
            </span>
          </div>
        </div>
        <div className="hero-portrait-column">
          <TiltSurface className="hero-portrait-surface">
            <div data-parallax>
              <Portrait hero language={language} />
            </div>
          </TiltSurface>
        </div>
      </div>
      <div className="hero-bottom" data-hero>
        <a href="#work" className="scroll-indicator mono">
          <span>
            <ArrowDown size={14} />
          </span>
          {t("SCROLL TO EXPLORE")}
        </a>
        <span className="hero-specialties mono">
          {profile.focus.map((focus, index) => (
            <span key={focus}>
              {index > 0 && <i />} {focus.toUpperCase()}
            </span>
          ))}
        </span>
        <span className="hero-edition mono">{t("A CLOSER LOOK / 01")}</span>
      </div>
    </section>
  );
}
