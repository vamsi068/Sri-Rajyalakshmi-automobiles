import { cacheLife, cacheTag } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { GalleryItemRecord, ServiceRecord } from "@/lib/supabase/types";

export const DEFAULT_SERVICES: ServiceRecord[] = [
  {
    id: 1,
    code: "01",
    slug: "engine-reboring",
    title: "Engine Reboring",
    subtitle: "Cylinder Boring Machine",
    short_description:
      "Precision boring to standard & oversize for maximum performance.",
    description:
      "Precision cylinder boring & honing to exact oversize tolerances. Restores factory compression, oil control, and engine performance.",
    badge: null,
    features: [
      "Bore capacity up to 140mm",
      "Cross-hatch cylinder honing included",
      "Block inspection & deck flatness check",
    ],
    starting_price: 4500,
    price_unit: "block",
    image_url: "/images/service-reboring.jpg",
    sort_order: 1,
    is_active: true,
  },
  {
    id: 2,
    code: "02",
    slug: "crankshaft-grinding",
    title: "Crank Shaft Grinding",
    subtitle: "Precision Grinding",
    short_description:
      "Accurate grinding & polishing to factory OEM specifications.",
    description:
      "Regrind main and connecting-rod crank journals to exact OEM dimensions for smooth oil clearance and long engine life.",
    badge: null,
    features: [
      "All car, SUV & commercial diesel models",
      "Undersize grinding up to -0.50mm / -0.75mm",
      "Micrometer journal measurement report",
    ],
    starting_price: 3800,
    price_unit: "crankshaft",
    image_url: "/images/service-crank-grinding.jpg",
    sort_order: 2,
    is_active: true,
  },
  {
    id: 3,
    code: "03",
    slug: "crank-polish",
    title: "Crank Polish",
    subtitle: "Micro-Finish Polishing",
    short_description:
      "Journal polishing & finishing for longer bearing and engine life.",
    description:
      "Fine micro-polishing to remove light surface wear, scoring, and chatter marks while restoring a smooth mirror-bearing finish.",
    badge: null,
    features: [
      "Mirror-grade Ra surface finish",
      "Removes light scoring & oxidation",
      "Ideal for standard-size journals",
    ],
    starting_price: 1500,
    price_unit: "crankshaft",
    image_url: "/images/service-crank-polish.jpg",
    sort_order: 3,
    is_active: true,
  },
  {
    id: 4,
    code: "04",
    slug: "crack-checking",
    title: "Crack Checking",
    subtitle: "Magnetic Particle & Dye Penetrant Testing",
    short_description:
      "Magnetic particle & dye penetrant non-destructive inspection.",
    description:
      "Non-destructive magnetic particle and UV fluorescent inspection to detect hairline stress fractures in critical cast-iron and alloy components before assembly.",
    badge: "MAGNETIC PARTICLE",
    features: [
      "Engine blocks & cylinder heads",
      "Crankshafts & connecting rods",
      "Rods, pistons & bearing caps",
      "Detailed inspection pass report",
    ],
    starting_price: 1200,
    price_unit: "part",
    image_url: "/images/service-crack-checking.jpg",
    sort_order: 4,
    is_active: true,
  },
  {
    id: 5,
    code: "05",
    slug: "welding-fabrication",
    title: "Welding & Fabrication",
    subtitle: "Custom Fabrication & Engine Repair",
    short_description:
      "Aluminium & cast iron repair by certified industrial welders.",
    description:
      "Strong, stress-relieved TIG & MIG welds and custom metal fabrication for cracked engine blocks, cylinder heads, manifolds, brackets, and structural mounts.",
    badge: "MIG / TIG WELDING",
    features: [
      "Precision MIG & TIG welding",
      "Cast iron, alloy & aluminium repair",
      "Custom engine brackets & mounts",
      "Pre-heated structural block repairs",
    ],
    starting_price: 1800,
    price_unit: "job",
    image_url: "/images/service-welding.jpg",
    sort_order: 5,
    is_active: true,
  },
  {
    id: 6,
    code: "06",
    slug: "cylinder-head-overhaul",
    title: "Cylinder Head Overhaul",
    subtitle: "Surface Skimming & Valve Seat Cutting",
    short_description:
      "Expert valve seat grinding, pressure testing & head resurfacing.",
    description:
      "Complete cylinder head reconditioning including CNC deck skimming, valve guide replacement, multi-angle valve seat cutting, and hot pressure leak testing.",
    badge: "OEM HEAD REBUILD",
    features: [
      "Precision CNC head resurfacing",
      "Valve seat cutting & vacuum sealing",
      "Guide replacement & pressure test",
      "Ready-to-bolt assembly finish",
    ],
    starting_price: 3200,
    price_unit: "head",
    image_url: "/images/workshop-hero.jpg",
    sort_order: 6,
    is_active: true,
  },
];

export const DEFAULT_GALLERY: GalleryItemRecord[] = [
  {
    id: 1,
    title: "Crankshaft Grinding",
    category: "Grinding",
    description:
      "Precision machining with heavy-duty cylindrical grinding technology for flawless journal geometry and exact OEM oil-clearance tolerance.",
    machine_spec: "Capacity up to 1200mm length • ±0.002mm concentricity",
    badge: "LIVE FROM OUR WORKSHOP",
    image_url: "/images/workshop-crank.jpg",
    sort_order: 1,
    is_featured: true,
  },
  {
    id: 2,
    title: "CNC Cylinder Block Reboring",
    category: "Engine Reboring",
    description:
      "Vertical CNC cylinder boring and diamond cross-hatch honing for passenger cars, SUVs, and heavy commercial diesel blocks.",
    machine_spec: "Bore range 45mm – 140mm • ±0.001mm roundness",
    badge: "CNC PRECISION BORING",
    image_url: "/images/service-reboring.jpg",
    sort_order: 2,
    is_featured: true,
  },
  {
    id: 3,
    title: "Micro-Finish Crank Polishing",
    category: "Polishing",
    description:
      "Final-stage precision journal polishing to achieve mirror bearing smoothness and eliminate friction hot-spots.",
    machine_spec: "Surface roughness < 0.2 Ra • All journals measured",
    badge: "MICRO-FINISH",
    image_url: "/images/service-crank-polish.jpg",
    sort_order: 3,
    is_featured: true,
  },
  {
    id: 4,
    title: "UV Magnetic Particle Crack Detection",
    category: "Inspection",
    description:
      "Fluorescent non-destructive testing on cylinder heads, blocks, and forged steel crankshafts to guarantee zero hidden fractures.",
    machine_spec: "UV-A Wet Fluorescent MPI • Certified inspection",
    badge: "MAGNETIC PARTICLE",
    image_url: "/images/service-crack-checking.jpg",
    sort_order: 4,
    is_featured: true,
  },
  {
    id: 5,
    title: "Cast Iron & Aluminium TIG Welding",
    category: "Welding",
    description:
      "Controlled pre-heat cast-iron and aluminium TIG/MIG welding for cracked water jackets, lugs, and custom workshop fabrication.",
    machine_spec: "AC/DC Pulse TIG & MIG • Post-weld machining",
    badge: "MIG / TIG WELDING",
    image_url: "/images/service-welding.jpg",
    sort_order: 5,
    is_featured: true,
  },
  {
    id: 6,
    title: "Complete Engine Machine Bay",
    category: "Machine Shop",
    description:
      "Inside Sri Rajyalakshmi Automobiles — equipped with calibrated CNC boring bars, hydraulic presses, and micrometer inspection benches.",
    machine_spec: "ISO 9001:2015 Process Standards • 25+ Years Expertise",
    badge: "ISO CERTIFIED BAY",
    image_url: "/images/workshop-hero.jpg",
    sort_order: 6,
    is_featured: true,
  },
];

export async function getServices(): Promise<{
  services: ServiceRecord[];
  source: "supabase" | "fallback";
}> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  try {
    const supabase = createServerSupabaseClient();
    if (!supabase) {
      return { services: DEFAULT_SERVICES, source: "fallback" };
    }

    const { data, error } = await supabase
      .from("services")
      .select(
        "id, code, slug, title, subtitle, short_description, description, badge, features, starting_price, price_unit, image_url, sort_order, is_active"
      )
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { services: DEFAULT_SERVICES, source: "fallback" };
    }

    return {
      services: data.map((row) => ({
        ...row,
        starting_price: Number(row.starting_price),
        features: Array.isArray(row.features) ? row.features : [],
      })),
      source: "supabase",
    };
  } catch {
    return { services: DEFAULT_SERVICES, source: "fallback" };
  }
}

export async function getWorkshopGallery(): Promise<{
  items: GalleryItemRecord[];
  source: "supabase" | "fallback";
}> {
  "use cache";
  cacheLife("minutes");
  cacheTag("workshop_gallery");

  try {
    const supabase = createServerSupabaseClient();
    if (!supabase) {
      return { items: DEFAULT_GALLERY, source: "fallback" };
    }

    const { data, error } = await supabase
      .from("workshop_gallery")
      .select(
        "id, title, category, description, machine_spec, badge, image_url, sort_order, is_featured"
      )
      .eq("is_featured", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { items: DEFAULT_GALLERY, source: "fallback" };
    }

    return {
      items: data as GalleryItemRecord[],
      source: "supabase",
    };
  } catch {
    return { items: DEFAULT_GALLERY, source: "fallback" };
  }
}

export { formatINR } from "@/lib/format";
