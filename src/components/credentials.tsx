"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { getCredentials } from "@/data/localized-content";
import { useLanguage } from "./language-provider";
import { ArrowUpRight } from "lucide-react";
import { MobileRailControls } from "./mobile-rail-controls";
import {
  credentialCategories,
  type CredentialCategory,
} from "@/data/portfolio";

export function Credentials() {
  const { language, t } = useLanguage();
  const credentials = getCredentials(language);
  const [active, setActive] = useState<CredentialCategory>("Certifications");
  const tabs = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const entries = credentials.filter(
    (credential) => credential.category === active,
  );
  useEffect(() => {
    const element = grid.current;
    if (!element || !matchMedia("(max-width: 760px) and (prefers-reduced-motion: no-preference)").matches) return;
    const cards = element.querySelectorAll<HTMLElement>(".credential-card");
    const observer = new IntersectionObserver((observations) => {
      observations.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("mobile-card-visible");
        observer.unobserve(target);
      });
    }, { root: element, threshold: 0.2 });
    cards.forEach((card) => {
      card.classList.add("mobile-card-reveal");
      observer.observe(card);
    });
    return () => {
      observer.disconnect();
      cards.forEach((card) => card.classList.remove("mobile-card-reveal", "mobile-card-visible"));
    };
  }, [active, language]);
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight")
      next = (index + 1) % credentialCategories.length;
    else if (event.key === "ArrowLeft")
      next =
        (index + credentialCategories.length - 1) % credentialCategories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = credentialCategories.length - 1;
    else return;
    event.preventDefault();
    setActive(credentialCategories[next]);
    tabs.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }
  return (
    <div className="credentials" data-reveal>
      <p className="recognition-note">
        {t(
          "Certifications, training, and guided learning from my ongoing study. Public verification links and certificate images are pending; course completion is not a professional license.",
        )}
      </p>
      <div
        className="credential-tabs"
        role="tablist"
        aria-label={t("Recognition categories")}
        ref={tabs}
      >
        {credentialCategories.map((category, index) => (
          <button
            key={t(category)}
            id={`tab-${t(category)}`}
            role="tab"
            aria-selected={active === category}
            aria-controls="credential-panel"
            tabIndex={active === category ? 0 : -1}
            onClick={() => setActive(category)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            {t(category)}
            <span className="mono">
              {String(
                credentials.filter((item) => item.category === category).length,
              ).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="credential-panel"
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
      >
        <MobileRailControls key={`controls-${active}`} targetId="credential-rail" label="Recognition categories" hint="Swipe to explore credentials" />
        <div id="credential-rail" className="credential-grid" key={`grid-${active}`} ref={grid} role="region" aria-label={t("Recognition categories")} tabIndex={0}>
          {entries.map((entry) => (
            <article key={entry.title} className="credential-card">
              {entry.image && (
                <Image
                  src={entry.image}
                  alt={`${entry.title} credential`}
                  width={600}
                  height={420}
                />
              )}
              <span className="mono">
                {entry.issuer} / {entry.date}
              </span>
              <span className="credential-type mono">{entry.status}</span>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              {!entry.url && (
                <span className="credential-evidence">
                  {t("Verification link pending")}
                </span>
              )}
              {entry.url && (
                <a href={entry.url} target="_blank" rel="noopener noreferrer">
                  {t("View credential")} <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
