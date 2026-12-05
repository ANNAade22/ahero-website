"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { SafeEmail } from "@/components/SafeEmail";
import { nav, org } from "@/lib/content";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className}>
      <path
        d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const overlayList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};

const overlayItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (reduce || open) {
      setHidden(false);
      return;
    }
    if (y > prev && y > 120) setHidden(true);
    else if (y < prev) setHidden(false);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const compact = !isHome || scrolled;
  const dark = open || (isHome && !scrolled);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
        <motion.div
          initial={false}
          animate={{ y: hidden && !open ? -110 : 0 }}
          transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-5xl"
        >
          <div
            className={clsx(
              "pointer-events-auto flex items-center justify-between gap-4 rounded-full pr-2 pl-3 backdrop-blur-xl transition-[background-color,box-shadow,padding] duration-300 md:pl-4",
              compact ? "py-1.5" : "py-2.5",
              dark
                ? "bg-navy-deep/35 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
                : "bg-ivory/80 shadow-[0_12px_40px_-18px_rgba(7,21,38,0.35)] ring-1 ring-navy/10",
            )}
          >
            <Link
              href="/"
              className="group flex items-center gap-2.5 rounded-full focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              aria-label={`${org.acronym} home`}
            >
              <span
                className={clsx(
                  "inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300",
                  compact ? "h-10 w-10" : "h-12 w-12",
                  dark && "bg-ivory/95 p-1 ring-1 ring-gold/60",
                )}
              >
                <Image
                  src="/ahero-mark.png"
                  alt=""
                  width={48}
                  height={45}
                  className="h-full w-auto transition-transform duration-500 group-hover:rotate-[-8deg]"
                  priority
                />
              </span>
              <span
                className={clsx(
                  "font-logo leading-none transition-[color,font-size] duration-300",
                  compact ? "text-[1.45rem]" : "text-[1.65rem]",
                  dark ? "text-white" : "text-navy",
                )}
              >
                {org.acronym}
              </span>
              <span aria-hidden className="ml-1 hidden h-1 w-1 rounded-full bg-gold lg:block" />
            </Link>

            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary"
              onMouseLeave={() => setHovered(null)}
            >
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    className={clsx(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
                      dark
                        ? active
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                        : active
                          ? "text-navy"
                          : "text-navy/70 hover:text-navy",
                    )}
                  >
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className={clsx(
                          "absolute inset-0 -z-10 rounded-full",
                          dark ? "bg-white/10" : "bg-navy/[0.06]",
                        )}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/get-involved"
                className="nav-shine group relative hidden items-center gap-1.5 overflow-hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-soft focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:inline-flex"
              >
                Support Us
                <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                className={clsx(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none lg:hidden",
                  dark ? "bg-white/10 text-white" : "bg-navy text-white",
                )}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((v) => !v)}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span className="relative block h-3 w-5">
                  <span
                    className={clsx(
                      "absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300",
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={clsx(
                      "absolute left-0 h-[1.5px] rounded bg-current transition-all duration-300",
                      open ? "top-1/2 w-full -translate-y-1/2 -rotate-45" : "bottom-0 w-3/5",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy-deep text-white lg:hidden"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 -left-20 h-64 w-64 rounded-full bg-teal/25 blur-3xl" />
            <div
              aria-hidden
              className="font-logo pointer-events-none absolute right-0 bottom-24 left-0 text-center text-[34vw] leading-none text-white/[0.04] select-none"
            >
              {org.acronym}
            </div>

            <div className="relative flex min-h-full flex-col px-7 pt-28 pb-10">
              <motion.ul
                variants={overlayList}
                initial="hidden"
                animate="show"
                className="flex flex-col gap-1"
              >
                {nav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li key={item.href} variants={overlayItem}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline gap-4 border-b border-white/10 py-4 focus-visible:outline-none"
                      >
                        <span className="w-6 text-xs font-semibold tracking-[0.14em] text-gold">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={clsx(
                            "font-serif text-4xl transition-colors group-hover:text-gold-soft group-focus-visible:text-gold-soft",
                            active ? "text-gold-soft italic" : "text-white",
                          )}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.45, duration: 0.4 }}
                className="mt-auto pt-12"
              >
                <Link
                  href="/get-involved"
                  onClick={() => setOpen(false)}
                  className="btn-gold w-full"
                >
                  Support Our Mission
                  <Arrow className="h-4 w-4" />
                </Link>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
                  <a href={`tel:${org.phoneHref}`} className="hover:text-gold">
                    {org.phoneDisplay}
                  </a>
                  <SafeEmail className="hover:text-gold" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
