"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { nav, org } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = !isHome || scrolled || open;

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-300",
        solid
          ? "bg-ivory/92 shadow-[0_1px_0_var(--line)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 md:gap-3.5"
          aria-label={`${org.acronym} home`}
        >
          <span
            className={clsx(
              "inline-flex h-14 w-14 shrink-0 items-center justify-center md:h-16 md:w-16",
              !solid &&
                "rounded-full bg-ivory p-1.5 shadow-[0_1px_3px_rgba(11,31,58,0.12)] ring-1 ring-black/5 md:p-2",
            )}
          >
            <Image
              src="/ahero-mark.png"
              alt=""
              width={64}
              height={60}
              className="h-full w-auto"
              priority
            />
          </span>
          <span
            className={clsx(
              "font-logo text-[1.65rem] leading-none md:text-[1.9rem]",
              solid ? "text-navy" : "text-white",
            )}
          >
            {org.acronym}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-sm font-medium tracking-wide transition-colors hover:text-gold",
                solid ? "text-navy" : "text-white/90",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/get-involved"
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              solid
                ? "bg-navy text-white hover:bg-navy-deep"
                : "bg-gold text-navy-deep hover:bg-gold-soft",
            )}
          >
            Support Us
          </Link>
        </nav>

        <button
          type="button"
          className={clsx(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden",
            solid ? "border-navy/20 text-navy" : "border-white/40 text-white",
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span className={clsx("h-px w-full bg-current transition", open && "translate-y-[7px] rotate-45")} />
            <span className={clsx("h-px w-full bg-current transition", open && "opacity-0")} />
            <span className={clsx("h-px w-full bg-current transition", open && "-translate-y-[7px] -rotate-45")} />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={clsx(
          "border-t border-line bg-ivory lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-3 text-base font-medium text-navy hover:bg-paper"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/get-involved"
            className="mt-2 btn-primary"
            onClick={() => setOpen(false)}
          >
            Support Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
