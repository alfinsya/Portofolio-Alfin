"use client";
import { useLanguage } from "@/components/language-provider";
import { useState } from "react";
import { AudioLines } from "lucide-react";
import { sentimentGroups } from "@/data/demos";

export function SentimentDemo() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const group = sentimentGroups[active];
  return (
    <div className="sentiment-demo" data-sentiment={active}>
      <div className="demo-brand">
        <AudioLines size={18} />
        {t("VOICE OF CUSTOMER")}
      </div>
      <div className="sentiment-main">
        <div className="sentiment-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <i>{active === 0 ? "+" : active === 1 ? "~" : "−"}</i>
        </div>
        <div
          className="keyword-cloud"
          aria-label={t("Illustrative keyword cluster")}
        >
          {group.keywords.map((keyword, i) => (
            <span key={t(keyword)} className={`keyword keyword-${i}`}>
              {t(keyword)}
            </span>
          ))}
        </div>
      </div>
      <div
        className="sentiment-controls"
        role="group"
        aria-label={t("Explore illustrative sentiment")}
      >
        {sentimentGroups.map((item, i) => (
          <button
            key={t(item.name)}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <i />
            {t(item.name)}
          </button>
        ))}
      </div>
      <div className="sentiment-feedback" aria-live="polite">
        <span className="mono">
          {t("EXAMPLE FEEDBACK / NOT A CUSTOMER RECORD")}
        </span>
        <p>{t(group.example)}</p>
        <small>{t(group.description)}</small>
      </div>
    </div>
  );
}
