"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import clsx from "clsx";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Reveal: fade + rise when the element scrolls into view              */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  x = 0,
  duration = 1,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: (stagger: number = 0.1) => ({ transition: { staggerChildren: stagger } }),
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export function RevealGroup({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SplitText: word-by-word masked rise. Wrap a word in *asterisks*     */
/* to render it as an accent (gold italic).                            */
/* ------------------------------------------------------------------ */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  accentClassName = "italic text-gold",
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  accentClassName?: string;
  immediate?: boolean;
}) {
  const words = text.split(" ");
  const plain = text.replace(/\*/g, "");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  let inAccent = false;
  return (
    <Tag ref={ref} className={className} aria-label={plain}>
      {words.map((raw, i) => {
        if (raw.startsWith("*")) inAccent = true;
        const accent = inAccent;
        if (raw.replace(/[.,!?:;]+$/, "").endsWith("*")) inAccent = false;
        const word = raw.replace(/\*/g, "");
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={clsx("inline-block will-change-transform", accent && accentClassName)}
              initial={{ y: "115%", rotate: 4 }}
              animate={show ? { y: "0%", rotate: 0 } : undefined}
              transition={{ duration: 1.1, delay: delay + i * stagger, ease }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        );
      })}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollText: words light up one by one as you scroll through         */
/* ------------------------------------------------------------------ */
function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative inline-block">
      <motion.span style={{ opacity }}>{word}</motion.span>&nbsp;
    </span>
  );
}

export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        return <ScrollWord key={i} word={w} progress={scrollYProgress} range={[start, start + 1 / words.length]} />;
      })}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* ParallaxImage: image drifts against scroll, optional clip reveal    */
/* ------------------------------------------------------------------ */
export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.12,
  sizes = "100vw",
  priority = false,
  reveal = true,
  imgClassName,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  sizes?: string;
  priority?: boolean;
  reveal?: boolean;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
  return (
    <motion.div
      ref={ref}
      className={clsx("relative overflow-hidden", className)}
      initial={reveal ? { clipPath: "inset(18% 8% 18% 8% round 24px)" } : undefined}
      whileInView={reveal ? { clipPath: "inset(0% 0% 0% 0% round 0px)" } : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease }}
    >
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -inset-y-[16%]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx("object-cover", imgClassName)} />
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter: animates a number when visible                             */
/* ------------------------------------------------------------------ */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 2.2, ease, onUpdate: (v) => setDisplay(v) });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee: infinite ticker; speeds up with scroll velocity            */
/* ------------------------------------------------------------------ */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((m) => (
        <span key={m} className="flex items-center">
          <span className="px-8 font-display text-4xl italic md:text-6xl">{m}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" className="text-gold" aria-hidden>
            <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className={clsx("group relative flex overflow-hidden", className)}>
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic: element gently follows the cursor                         */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={clsx("inline-block", className)}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollProgress: thin gold bar at the top of the page                */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gold" />;
}
