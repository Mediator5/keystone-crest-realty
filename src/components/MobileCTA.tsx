"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Sticky conversion bar on small screens once the visitor starts scrolling. */
export default function MobileCTA() {
  const pathname = usePathname();
  const onListing = pathname.startsWith("/properties/");
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink/95 p-2 shadow-2xl backdrop-blur md:hidden"
        >
          <a href={site.phoneHref} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 text-white" aria-label="Call us">
            <Phone size={18} />
          </a>
          <Link href={onListing ? "#book" : "/contact?inquiry=viewing"} className="btn-gold flex-1 py-3!">
            <CalendarCheck size={17} /> Book a Private Viewing
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
