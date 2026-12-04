"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { ease } from "./motion";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 500 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease }}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          solid && !open ? "bg-ivory/85 text-ink shadow-[0_1px_0_rgba(14,26,43,0.08)] backdrop-blur-xl" : "text-white",
          open && "text-white"
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} home`} className="relative z-10">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link key={item.href} href={item.href} className="group relative py-2 text-[13px] font-semibold uppercase tracking-[0.18em]">
                  {item.label}
                  <span
                    className={clsx(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <a href={site.phoneHref} className="hidden items-center gap-2 text-sm font-semibold xl:flex">
              <Phone size={15} className="text-gold" /> {site.phone}
            </a>
            <Link href="/contact?inquiry=viewing" className="btn-gold hidden px-6! py-3! sm:inline-flex">
              Book a Viewing <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className={clsx(
                "grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden",
                solid && !open ? "border-ink/15" : "border-white/30"
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ink text-ivory lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease }}
          >
            <nav className="container-x mt-28 flex flex-1 flex-col gap-2" aria-label="Mobile">
              {[{ href: "/", label: "Home" }, ...site.nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.7, ease }}
                >
                  <Link href={item.href} className="flex items-center justify-between border-b border-white/10 py-4 font-display text-4xl">
                    {item.label}
                    <ArrowUpRight className="text-gold" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-auto space-y-4 pb-10"
              >
                <Link href="/contact?inquiry=viewing" className="btn-gold w-full">
                  Book a Private Viewing
                </Link>
                <a href={site.phoneHref} className="btn-outline-light w-full">
                  <Phone size={16} /> {site.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
