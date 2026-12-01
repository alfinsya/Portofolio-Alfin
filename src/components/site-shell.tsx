"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navigation, profile } from "@/data/portfolio";
import { LanguageToggle, useLanguage } from "./language-provider";
import { Magnetic } from "./motion/surfaces";

export { MotionShell } from "./motion/motion-shell";

const subscribeTheme = (callback: () => void) => {
  window.addEventListener("portfolio-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", callback);
  };
};
const getTheme = () => document.documentElement.dataset.theme ?? "dark";
const getServerTheme = () => "dark";

function ThemeToggle() {
  const { t } = useLanguage();
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("as-theme", next);
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  return (
    <button
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label={t(`Switch to ${theme === "dark" ? "light" : "dark"} theme`)}
    >
      {theme === "dark" ? (
        <Sun size={18} strokeWidth={1.3} />
      ) : (
        <Moon size={18} strokeWidth={1.3} />
      )}
    </button>
  );
}

export function Header() {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const closeMenu = () => dialogRef.current?.close();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const progress = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (progressRef.current)
          progressRef.current.style.transform = `scaleX(${self.progress})`;
        if (headerRef.current)
          headerRef.current.dataset.scrolled = String(self.scroll() > 35);
      },
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -65%" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => {
      progress.kill();
      observer.disconnect();
    };
  }, [pathname]);

  function containFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const targets =
      dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
    if (!targets?.length) return;
    const first = targets[0];
    const last = targets[targets.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <a href="#main" className="skip-link">
        {t("Skip to content")}
      </a>
      <div className="reading-progress" aria-hidden="true">
        <div ref={progressRef} />
      </div>
      <header className="site-header" ref={headerRef}>
        <nav className="desktop-nav" aria-label={t("Main navigation")}>
          {navigation.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === "/" && item.href === `/#${active}`
                  ? "location"
                  : undefined
              }
            >
              <span className="nav-index mono">{item.index}</span>
              {t(item.label)}
              <span className="nav-underline" />
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageToggle />
          <ThemeToggle />
          <Magnetic>
            <Link className="header-contact mono" href="/#contact">
              {t("LET'S CONNECT")} <ArrowUpRight size={15} />
            </Link>
          </Magnetic>
          <button
            className="icon-button menu-toggle"
            aria-label={t("Open navigation menu")}
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
          >
            <Menu size={23} strokeWidth={1.3} />
          </button>
        </div>
      </header>
      <dialog
        ref={dialogRef}
        className="nav-dialog"
        aria-label={t("Navigation menu")}
        onKeyDown={containFocus}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="nav-dialog-inner">
          <div className="nav-dialog-top">
            <span className="mono">{t("MENU")}</span>
            <button
              className="icon-button"
              onClick={closeMenu}
              aria-label={t("Close navigation menu")}
            >
              <X size={26} />
            </button>
          </div>
          <nav aria-label={t("Mobile navigation")}>
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                style={{ animationDelay: `${index * 0.045}s` }}
              >
                <span className="mono">{item.index}</span>
                {t(item.label)}
                <ArrowUpRight size={28} />
              </Link>
            ))}
          </nav>
          <p className="mono">
            {profile.title.toUpperCase()} / {profile.location.toUpperCase()}
          </p>
        </div>
      </dialog>
    </>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const returningHome = useRef(false);
  useEffect(() => {
    if (pathname !== "/" || !returningHome.current) return;
    returningHome.current = false;
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return (
    <footer className="site-footer">
      <span className="footer-copyright mono">
        © {new Date().getFullYear()} · {t("BUILT WITH INTENTION.")}
      </span>
      <Link
        href="/#top"
        className="back-top mono"
        onClick={(event) => {
          event.preventDefault();
          if (pathname !== "/") {
            returningHome.current = true;
            router.push("/#top", { scroll: false });
            return;
          }
          window.history.replaceState(window.history.state, "", "/#top");
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        }}
      >
        {t("BACK TO TOP")} <ArrowUp size={14} />
      </Link>
    </footer>
  );
}
