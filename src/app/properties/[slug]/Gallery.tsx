"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Grid2x2, X } from "lucide-react";
import { img } from "@/lib/site";
import { ease } from "@/components/motion";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <div ref={ref} className="grid h-[70svh] min-h-[480px] grid-cols-4 grid-rows-2 gap-2 md:gap-3">
        {images.slice(0, 5).map((src, i) => (
          <motion.button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.15 + i * 0.08, ease }}
            className={`group relative overflow-hidden rounded-2xl bg-linen ${i === 0 ? "col-span-4 row-span-2 md:col-span-2" : "hidden md:block"}`}
            aria-label={`Open photo ${i + 1} of ${title}`}
          >
            <motion.div style={i === 0 ? { y } : undefined} className="absolute inset-0">
              <Image src={img(src, i === 0 ? 2000 : 1000)} alt={`${title} photo ${i + 1}`} fill priority={i < 2} sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "25vw"} className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
            </motion.div>
            {i === 0 && (
              <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-ink shadow md:hidden">
                <Grid2x2 size={14} /> {images.length} photos
              </span>
            )}
            {i === 4 && (
              <span className="absolute inset-0 grid place-items-center bg-ink/40 text-sm font-semibold text-white">
                <span className="flex items-center gap-2"><Grid2x2 size={16} /> View all {images.length} photos</span>
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col bg-midnight/97 text-white"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photos`}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between p-5">
              <p className="text-sm text-white/70">{open + 1} / {images.length}</p>
              <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-ink" aria-label="Close gallery">
                <X size={20} />
              </button>
            </div>
            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                <motion.div key={open} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5, ease }} className="absolute inset-4 md:inset-x-24">
                  <Image src={img(images[open], 2400)} alt={`${title} photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-ink" aria-label="Previous photo">
                <ChevronLeft />
              </button>
              <button type="button" onClick={() => step(1)} className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-ink" aria-label="Next photo">
                <ChevronRight />
              </button>
            </div>
            <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto p-5">
              {images.map((src, i) => (
                <button key={src} type="button" onClick={() => setOpen(i)} className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-gold" : "opacity-50 hover:opacity-100"}`} aria-label={`Show photo ${i + 1}`}>
                  <Image src={img(src, 300)} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
