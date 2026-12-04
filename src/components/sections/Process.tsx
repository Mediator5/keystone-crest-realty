"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { img } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "A conversation, not a questionnaire",
    text: "We start by listening: how you live, who you host, the morning light you love. Then we build a private shortlist, including homes that never reach the open market.",
    image: "1602780765205-532dc7f6ded3",
    tone: "bg-sand",
  },
  {
    n: "02",
    title: "Private viewings on your schedule",
    text: "In-person tours, after-hours visits or live video walkthroughs with an advisor. Every viewing comes with a neighborhood brief and comparable sales.",
    image: "1782332315764-2f010d2a4974",
    tone: "bg-linen",
  },
  {
    n: "03",
    title: "Negotiation with quiet confidence",
    text: "Our advisors read the market and the room. Clients save an average of 4.2% against asking on purchases, and sellers achieve 101.6% of list price.",
    image: "1521791136064-7986c2920216",
    tone: "bg-[#E9DDD3]",
  },
  {
    n: "04",
    title: "Keys in hand, and beyond",
    text: "From inspections and private lenders to movers, designers and school tours, we coordinate every detail until you are settled, and stay on call long after.",
    image: "1741156386380-0236c72eb6f9",
    tone: "bg-[#E4E6DD]",
  },
];

function Card({ step, i, progress, total }: { step: (typeof steps)[number]; i: number; progress: MotionValue<number>; total: number }) {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.035]);
  return (
    <div className="sticky top-0 flex h-screen items-center justify-center">
      <motion.div
        style={{ scale, top: `${i * 28}px` }}
        className={`relative grid w-full origin-top overflow-hidden rounded-[32px] shadow-[0_-20px_60px_-30px_rgba(14,26,43,0.35)] md:grid-cols-2 ${step.tone}`}
      >
        <div className="flex flex-col justify-between p-8 md:p-14">
          <span className="font-display text-8xl leading-none text-gold md:text-9xl">{step.n}</span>
          <div className="mt-10">
            <h3 className="text-4xl leading-tight md:text-5xl">{step.title}</h3>
            <p className="mt-5 max-w-md leading-relaxed text-ink/70">{step.text}</p>
          </div>
        </div>
        <div className="relative min-h-[260px] md:min-h-[520px]">
          <Image src={img(step.image, 1400)} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </motion.div>
    </div>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="bg-ivory">
      <div className="container-x pt-28 md:pt-36">
        <p className="eyebrow text-gold-deep">The Keystone way</p>
        <h2 className="mt-5 max-w-3xl text-5xl leading-[0.95] md:text-7xl">
          Four steps to the <span className="italic text-gold-deep">front door</span>
        </h2>
      </div>
      <div ref={ref} className="container-x relative pb-24">
        {steps.map((s, i) => (
          <Card key={s.n} step={s} i={i} progress={scrollYProgress} total={steps.length} />
        ))}
      </div>
    </section>
  );
}
