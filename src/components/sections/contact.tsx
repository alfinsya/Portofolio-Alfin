import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { Magnetic } from "@/components/motion/surfaces";

export function Contact({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: profile.email ? `mailto:${profile.email}` : null,
      Icon: Mail,
    },
    {
      label: "LinkedIn",
      value: profile.social.linkedin,
      href: profile.social.linkedin,
      Icon: Linkedin,
    },
    {
      label: "GitHub",
      value: profile.social.github,
      href: profile.social.github,
      Icon: Github,
    },
  ];
  return (
    <section id="contact" className="contact-section section-shell">
      <div className="contact-grid-art" aria-hidden="true" />
      <div className="contact-top mono" data-reveal>
        <span>06 / {t("START A CONVERSATION")}</span>
        <span>{profile.location.toUpperCase()} ↗</span>
      </div>
      <div className="contact-heading">
        <p data-reveal>{t("Have an idea worth building?")}</p>
        <h2 data-mask>
          <span className="mask-line">
            <span>{t("Let's build")}</span>
          </span>
          <span className="mask-line">
            <span>
              {t("something")} <em>{t("meaningful.")}</em>
            </span>
          </span>
        </h2>
        <Magnetic className="contact-magnetic">
          <a
            href={
              profile.email ? `mailto:${profile.email}` : "#contact-channels"
            }
            className="contact-cta"
            aria-label={
              profile.email
                ? t("Send Alfin an email")
                : t("View contact options")
            }
          >
            <ArrowDownRight size={52} strokeWidth={0.8} />
            <span className="mono">
              {profile.email ? t("SAY HELLO") : t("CONTACT OPTIONS")}
            </span>
          </a>
        </Magnetic>
      </div>
      <div className="contact-bottom" data-reveal>
        <p>
          {t(
            "I'm open to software engineering opportunities, AI-focused collaborations, and data-driven projects. If you have an interesting problem to solve, I'd love to connect.",
          )}
        </p>
        <div className="contact-channels" id="contact-channels">
          {channels
            .filter((channel) => channel.href)
            .map(({ label, value, href, Icon }) =>
              href ? (
                <a
                  href={href}
                  className="contact-channel"
                  key={label}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                >
                  <Icon size={19} strokeWidth={1.3} />
                  <span>
                    {label}
                    <small>
                      {label === "Email" ? value : t("View profile")}
                    </small>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ) : null,
            )}
        </div>
      </div>
    </section>
  );
}
