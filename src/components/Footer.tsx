import Link from "next/link";
import { nav, org } from "@/lib/content";

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 0 13.6 10.4 24 12 13.6 13.6 12 24 10.4 13.6 0 12 10.4 10.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-12 bottom-0 h-32 w-32 rounded-full bg-teal/15 blur-3xl" />

      <div
        aria-hidden
        className="font-logo pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 select-none text-[clamp(4rem,10vw,7rem)] leading-none text-white/[0.05]"
      >
        {org.acronym}
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 md:px-8 md:py-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-md">
            <p className="font-serif text-lg leading-snug md:text-xl">
              We do not simply serve women.{" "}
              <span className="italic text-gold-soft">We help women lead.</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/get-involved"
                className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-soft"
              >
                Support Our Mission
              </Link>
              <Link
                href="/funders"
                className="rounded-full border border-white/35 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-white/40 uppercase">
                Explore
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/80 transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-white/40 uppercase">
                Say hello
              </p>
              <ul className="mt-2 space-y-0.5 text-white/80">
                <li>
                  <a
                    href={`mailto:${org.email}`}
                    className="transition-colors hover:text-gold"
                  >
                    {org.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${org.phoneHref}`}
                    className="transition-colors hover:text-gold"
                  >
                    {org.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2.5 border-t border-white/10 pt-3 text-xs text-white/50">
          <Star className="h-2 w-2 text-gold/70" />
          <p>
            © {new Date().getFullYear()} {org.acronym}
          </p>
          <Star className="h-2 w-2 text-gold/70" />
        </div>
      </div>
    </footer>
  );
}
