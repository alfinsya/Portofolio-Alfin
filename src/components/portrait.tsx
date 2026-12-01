import Image from "next/image";
import { getProfile } from "@/data/localized-content";
import type { Language } from "@/lib/language";

export function Portrait({
  hero = false,
  language = "en",
}: {
  hero?: boolean;
  language?: Language;
}) {
  const profile = getProfile(language);
  return (
    <figure className={`portrait ${hero ? "portrait-hero" : ""}`}>
      <div
        className="portrait-image-wrap"
        data-portrait-reveal={hero || undefined}
      >
        <Image
          src={profile.photo}
          alt={profile.photoAlt}
          fill
          loading={hero ? "eager" : "lazy"}
          fetchPriority={hero ? "high" : undefined}
          sizes={
            hero
              ? "(max-width: 760px) 70vw, 42vw"
              : "(max-width: 760px) 40vw, 28vw"
          }
          className="portrait-photo"
        />
        {!hero && <div className="portrait-grain" aria-hidden="true" />}
      </div>
      {!hero && (
        <>
          <span
            className="portrait-registration registration-top"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="portrait-registration registration-bottom"
            aria-hidden="true"
          >
            +
          </span>
        </>
      )}
    </figure>
  );
}
