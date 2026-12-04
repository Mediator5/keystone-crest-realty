import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Bath, BedDouble, Maximize } from "lucide-react";
import { formatPrice, type Property } from "@/lib/properties";
import { img } from "@/lib/site";

export default function PropertyCard({ property, priority = false, className }: { property: Property; priority?: boolean; className?: string }) {
  const p = property;
  return (
    <Link href={`/properties/${p.slug}`} className={clsx("group block", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-linen">
        <Image
          src={img(p.images[0], 1200)}
          alt={`${p.title} in ${p.city}, ${p.state}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
        />
        <Image
          src={img(p.images[1], 1200)}
          alt=""
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span
            className={clsx(
              "rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-md",
              p.status === "Under Offer" ? "bg-white/85 text-ink" : p.status === "New Listing" ? "bg-rose text-ink" : "bg-gold text-ink"
            )}
          >
            {p.status}
          </span>
          <span className="rounded-full bg-ink/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">{p.type}</span>
        </div>
        <span className="absolute right-4 top-4 grid h-11 w-11 -translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
            {p.neighborhood} · {p.city}, {p.state}
          </p>
          <h3 className="mt-2 font-display text-[32px] leading-none">{p.title}</h3>
          <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
            <span className="font-display text-2xl">{formatPrice(p.price)}</span>
            <span className="flex items-center gap-4 text-xs text-white/85">
              <span className="flex items-center gap-1.5"><BedDouble size={15} /> {p.beds}</span>
              <span className="flex items-center gap-1.5"><Bath size={15} /> {p.baths}</span>
              <span className="hidden items-center gap-1.5 sm:flex"><Maximize size={14} /> {p.sqft.toLocaleString()} ft²</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
