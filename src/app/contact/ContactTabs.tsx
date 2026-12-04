"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";
import ContactForm from "@/components/forms/ContactForm";
import ViewingForm from "@/components/forms/ViewingForm";

const tabs = [
  { id: "viewing", label: "Book a viewing" },
  { id: "contact", label: "General inquiry" },
] as const;

export default function ContactTabs() {
  const params = useSearchParams();
  const [tab, setTab] = useState<"viewing" | "contact">(params.get("inquiry") === "viewing" ? "viewing" : "contact");

  return (
    <div>
      <div className="relative mb-8 grid grid-cols-2 rounded-full bg-sand p-1.5" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={clsx("relative z-10 rounded-full py-3 text-sm font-semibold transition-colors", tab === t.id ? "text-ivory" : "text-ink/70")}
          >
            {tab === t.id && <motion.span layoutId="tab-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
          <h2 className="font-display text-3xl">{tab === "viewing" ? "Request a private viewing" : "Send us a message"}</h2>
          <p className="mb-7 mt-2 text-sm text-mist">
            {tab === "viewing" ? "Pick a property and a day that suits you. We'll confirm within two business hours." : "Tell us a little about what you need and we'll match you with the right advisor."}
          </p>
          {tab === "viewing" ? <ViewingForm /> : <ContactForm />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
