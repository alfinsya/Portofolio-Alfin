"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";

const TransitionContext = createContext<(href: string) => void>(
  () => undefined,
);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<{
    href: string;
    finish: () => void;
    timeout: ReturnType<typeof setTimeout>;
  } | null>(null);
  const transition = useRef<ViewTransition | null>(null);

  useEffect(() => {
    if (pending.current?.href === pathname) {
      clearTimeout(pending.current.timeout);
      pending.current.finish();
      pending.current = null;
    }
  }, [pathname]);

  useEffect(
    () => () => {
      if (pending.current) {
        clearTimeout(pending.current.timeout);
        pending.current.finish();
      }
      transition.current?.skipTransition();
    },
    [],
  );

  const navigate = useCallback(
    (href: string) => {
      if (
        !document.startViewTransition ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        href === pathname
      ) {
        router.push(href);
        return;
      }
      transition.current?.skipTransition();
      transition.current = document.startViewTransition(
        () =>
          new Promise<void>((finish) => {
            if (pending.current) {
              clearTimeout(pending.current.timeout);
              pending.current.finish();
            }
            pending.current = {
              href,
              finish,
              timeout: setTimeout(finish, 4000),
            };
            router.push(href);
          }),
      );
      void transition.current.finished.catch(() => undefined);
    },
    [pathname, router],
  );

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
    </TransitionContext.Provider>
  );
}

export function TransitionLink({
  children,
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const navigate = useContext(TransitionContext);
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank" ||
          typeof href !== "string" ||
          !href.startsWith("/work/")
        )
          return;
        event.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </Link>
  );
}
