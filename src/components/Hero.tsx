"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { org } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2400&q=80"
        alt="Women gathered in community conversation"
        fill
        priority
        className="object-cover object-[center_30%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy/78 to-navy/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(196,163,90,0.18),transparent_35%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-8 md:pb-24 md:pt-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="gold-rule text-gold-soft">{org.name}</p>
          <h1 className="mt-5 max-w-2xl font-serif text-[clamp(1.6rem,4vw,2.6rem)] leading-snug text-white">
            {org.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            A Minnesota nonprofit founded by immigrant women to advance rights,
            digital inclusion, economic opportunity, and community support for
            women and girls.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/get-involved" className="btn-gold nav-shine">
              Support Our Mission
            </a>
            <a href="/programs" className="btn-secondary">
              Explore Our Programs
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
