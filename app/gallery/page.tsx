import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { GalleryGrid } from "@/components/GalleryGrid";
import { getWorkshopGallery } from "@/lib/data/workshop";

export const metadata: Metadata = {
  title: "Workshop Gallery",
  description:
    "Inside Sri Rajyalakshmi Automobiles — CNC cylinder boring, crankshaft grinding, micro-polishing, UV crack checking, and precision TIG/MIG welding bays.",
};

export default async function GalleryPage() {
  const { items } = await getWorkshopGallery();

  return (
    <div className="bg-[#0a0b0e]">
      <section className="border-b border-white/[0.08] bg-[#08090c]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-12 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
              <span className="h-[2px] w-6 bg-orange-500" />
              INSIDE OUR MACHINE SHOP
            </div>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Workshop <span className="text-orange-500">Gallery</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Explore our precision CNC boring bars, cylindrical crankshaft
              grinders, non-destructive testing benches, and welding bays.
            </p>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="font-semibold text-orange-400">Gallery</span>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <GalleryGrid items={items} />
      </section>
    </div>
  );
}
