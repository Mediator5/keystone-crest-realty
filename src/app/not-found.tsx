import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { img, photos } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink text-white">
      <Image src={img(photos.cityGlass, 2000)} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="container-x relative py-40">
        <p className="eyebrow text-gold-soft">Error 404</p>
        <h1 className="mt-6 max-w-3xl text-6xl leading-[0.95] md:text-8xl">
          This address is <span className="italic text-gold-soft">off the market.</span>
        </h1>
        <p className="mt-6 max-w-lg text-white/70">The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back to something beautiful.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/properties" className="btn-gold">Browse properties <ArrowUpRight size={16} /></Link>
          <Link href="/" className="btn-outline-light">Back home</Link>
        </div>
      </div>
    </section>
  );
}
