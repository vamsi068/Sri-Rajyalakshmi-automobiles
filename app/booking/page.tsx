import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { WorkshopShowcase } from "@/components/WorkshopShowcase";
import { getServices, getWorkshopGallery } from "@/lib/data/workshop";

export const metadata: Metadata = {
  title: "Book Your Workshop Slot",
  description:
    "Schedule engine reboring, crankshaft grinding, crank polishing, crack checking, or welding online at Sri Rajyalakshmi Automobiles.",
};

async function BookingFormWithQuery({
  searchParams,
}: Pick<PageProps<"/booking">, "searchParams">) {
  const [params, { services }] = await Promise.all([
    searchParams,
    getServices(),
  ]);

  const serviceParam =
    typeof params.service === "string" ? params.service : undefined;

  return <BookingForm services={services} defaultServiceSlug={serviceParam} />;
}

export default async function BookingPage(props: PageProps<"/booking">) {
  const { items } = await getWorkshopGallery();

  return (
    <section className="industrial-grid relative bg-[#0a0b0e] py-10 sm:py-14">
      <div
        className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-orange-600/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Booking Form */}
        <div className="lg:col-span-5">
          <Suspense
            fallback={
              <div className="h-[640px] animate-pulse rounded-2xl border border-white/[0.08] bg-[#12141a]" />
            }
          >
            <BookingFormWithQuery searchParams={props.searchParams} />
          </Suspense>
        </div>

        {/* Right: Workshop Showcase + Contact / Timing */}
        <div className="lg:col-span-7">
          <WorkshopShowcase items={items} />
        </div>
      </div>
    </section>
  );
}
