"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionShell({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
        const portrait = container.current?.querySelector(
          "[data-portrait-reveal]",
        );
        const characters =
          container.current?.querySelectorAll("[data-name-char]");
        if (portrait)
          entrance.fromTo(
            portrait,
            { clipPath: "inset(0 0 100% 0)", scale: 1.06 },
            { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.25 },
            0,
          );
        if (characters?.length)
          entrance.fromTo(
            characters,
            { yPercent: 110, rotate: 6 },
            { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.035 },
            0.2,
          );
        entrance.fromTo(
          "[data-hero]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            clearProps: "all",
          },
          0.4,
        );

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 94%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((element) => {
          gsap.fromTo(
            element.querySelectorAll(".mask-line > span"),
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 91%", once: true },
            },
          );
        });
        gsap.utils
          .toArray<HTMLElement>("[data-word-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element.querySelectorAll("[data-word]"),
              { opacity: 0.22 },
              {
                opacity: 1,
                stagger: 0.1,
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top 80%",
                  end: "bottom 42%",
                  scrub: 0.5,
                },
              },
            );
          });
        media.add("(min-width: 761px)", () => {
        gsap.utils
          .toArray<HTMLElement>(".expertise-card")
          .forEach((element, index) => {
            gsap.fromTo(
              element,
              { y: 55, rotate: index % 2 ? 2 : -2 },
              {
                y: 0,
                rotate: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 94%",
                  once: true,
                },
              },
            );
          });
        });
        media.add("(max-width: 760px)", () => {
          const rail = container.current?.querySelector(".expertise-bento");
          if (!rail) return;
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              gsap.fromTo(entry.target, { y: 24, opacity: 0 }, {
                y: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "all",
              });
              observer.unobserve(entry.target);
            });
          }, { root: rail, threshold: 0.2 });
          rail.querySelectorAll(".expertise-card").forEach((card) => observer.observe(card));
          return () => observer.disconnect();
        });
        gsap.utils
          .toArray<SVGPathElement>("[data-chart-line]")
          .forEach((line) => {
            gsap.fromTo(
              line,
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: 1.6,
                ease: "power2.inOut",
                scrollTrigger: { trigger: line, start: "top 92%", once: true },
              },
            );
          });
        gsap.utils
          .toArray<HTMLElement>("[data-timeline-fill]")
          .forEach((line) => {
            gsap.fromTo(
              line,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: line.parentElement,
                  start: "top 80%",
                  end: "bottom 55%",
                  scrub: true,
                },
              },
            );
          });
        media.add("(min-width: 900px)", () => {
          gsap.utils
            .toArray<HTMLElement>("[data-parallax]")
            .forEach((element) => {
              gsap.to(element, {
                yPercent: -7,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top top",
                  end: "bottom top",
                  scrub: 1,
                },
              });
            });
        });
      });
      return () => media.revert();
    }, container);
    // Filters, disclosure rows, and recognition tabs can change the page height.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    if (container.current) observer.observe(container.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      context.revert();
    };
  }, [pathname]);

  return <div ref={container}>{children}</div>;
}
