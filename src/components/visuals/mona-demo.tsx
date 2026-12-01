"use client";
import { useLanguage } from "@/components/language-provider";
import { useState } from "react";
import { MessageSquare, MessagesSquare, PanelTop } from "lucide-react";
import { channels } from "@/data/demos";

const icons = [PanelTop, MessagesSquare];
const paths = [
  "M82 105C180 105 155 155 270 155",
  "M82 205C180 205 155 155 270 155",
];

export function MonaDemo() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  return (
    <div className="mona-demo">
      <div className="demo-title">
        <MessageSquare size={20} strokeWidth={1.3} />
        <span>
          {t("Conversations,")}
          <br />
          <em>{t("with context.")}</em>
        </span>
      </div>
      <div className="mona-graph">
        <svg viewBox="0 0 540 300" fill="none" aria-hidden="true">
          <circle cx="270" cy="155" r="106" className="demo-orbit" />
          <circle cx="270" cy="155" r="70" className="demo-orbit" />
          {paths.map((path, i) => (
            <path
              d={path}
              key={path}
              className={
                active === i ? "channel-flow is-active" : "channel-flow"
              }
            />
          ))}
          <path
            d="M270 155C380 155 365 80 466 80M270 155C380 155 365 230 466 230"
            className="channel-flow is-active"
          />
          <rect
            x="239"
            y="124"
            width="62"
            height="62"
            rx="15"
            className="dialogue-node"
          />
          <path d="M252 140h36v24h-13l-8 7v-7h-15z" className="dialogue-icon" />
          {[
            [466, 80],
            [466, 230],
          ].map(([x, y]) => (
            <g key={y}>
              <rect
                x={x - 24}
                y={y - 18}
                width="48"
                height="36"
                rx="5"
                className="channel-message"
              />
              <path
                d={`M${x - 13} ${y - 4}h26m-26 8h18`}
                className="demo-grid-line"
              />
            </g>
          ))}
        </svg>
        <div
          className="channel-buttons"
          role="group"
          aria-label={t("Explore communication channels")}
        >
          {channels.map((channel, i) => {
            const Icon = icons[i];
            return (
              <button
                key={t(channel.name)}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <Icon size={17} strokeWidth={1.4} />
                <span>{t(channel.name)}</span>
              </button>
            );
          })}
        </div>
        <span className="dialogue-label mono">{t("DIALOGUE")}</span>
        <span className="context-label mono">{t("CONTEXT")}</span>
      </div>
      <p className="demo-explanation" aria-live="polite">
        {t(channels[active].description)}
      </p>
    </div>
  );
}
