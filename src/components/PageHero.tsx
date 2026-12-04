"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SplitText, ease } from "./motion";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-white">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }} className="absolute inset-0">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/30" />
      <motion.div style={{ opacity: fade }} className="container-x relative pb-16 pt-40 md:pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-2">
              <ChevronRight size={12} />
              <Link href={c.href} className="hover:text-white">{c.label}</Link>
            </span>
          ))}
        </nav>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }} className="eyebrow text-gold-soft">
          {eyebrow}
        </motion.p>
        <SplitText as="h1" text={title} immediate delay={0.3} className="mt-5 max-w-5xl text-5xl leading-[0.95] md:text-7xl lg:text-8xl" accentClassName="italic text-gold-soft" />
        {subtitle && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8, ease }} className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {subtitle}
          </motion.p>
        )}
        {children}
      </motion.div>
    </section>
  );
}
