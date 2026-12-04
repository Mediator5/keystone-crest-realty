import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import PropertySearch from "./PropertySearch";
import { img, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Luxury Properties for Sale",
  description: "Search estates, penthouses, villas and waterfront homes for sale with Keystone Crest Realty. Filter by market, price, type and bedrooms, then book a private viewing.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Residences of *distinction*"
        subtitle="Explore our current portfolio across America's most desirable addresses. Every home can be viewed privately, in person or by live video."
        image={img(photos.modernPool, 2400)}
        crumbs={[{ href: "/properties", label: "Properties" }]}
      />
      <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
        <PropertySearch />
      </Suspense>
      <CtaBand image={photos.whiteCoupleBoxes} title="Can't find *the one?* We probably know where it is." />
    </>
  );
}
