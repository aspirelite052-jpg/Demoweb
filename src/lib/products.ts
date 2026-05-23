import {
  Anchor,
  Box,
  Cog,
  Drill,
  Factory,
  Layers,
  Nut,
  Package,
  Settings,
  Shield,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface ProductSubcategory {
  name: string;
  description: string;
}

export interface ProductCategory {
  slug: string;
  title: string;
  shortTitle: string;
  /** SEO-optimized H1 (one per page) */
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  icon: LucideIcon;
  description: string;
  overview: string;
  subcategories: ProductSubcategory[];
  applications: string[];
}

export const productCategories: ProductCategory[] = [
  {
    slug: "fasteners-malta",
    title: "Fasteners",
    shortTitle: "Fasteners",
    h1: "Industrial Fasteners & Fixings in Malta",
    seoTitle: "Fasteners Malta | Bolts, Nuts, Screws & Anchors",
    seoDescription:
      "Buy industrial fasteners in Malta — bolts, nuts, screws, washers, and anchors for workshops, shipyards, and construction. B2B supplier in Marsa: Joseph Bezzina & Co Ltd.",
    keywords: [
      "fasteners Malta",
      "bolts Malta",
      "nuts Malta",
      "industrial screws Malta",
      "washers Malta",
      "anchors Malta",
      "structural fasteners Malta",
      "industrial fixings Marsa",
    ],
    icon: Nut,
    description:
      "Complete fastener supply for structural, mechanical, and maintenance applications.",
    overview:
      "We supply a comprehensive range of industrial fasteners for engineering, construction, and workshop applications across Malta. From standard hex bolts to specialist anchors, our stock supports reliable assembly and maintenance work.",
    subcategories: [
      {
        name: "Bolts",
        description:
          "Hex bolts, set screws, and structural fasteners for mechanical and construction assemblies.",
      },
      {
        name: "Nuts",
        description:
          "Hex nuts, lock nuts, and threaded fasteners matched to bolt specifications.",
      },
      {
        name: "Screws",
        description:
          "Machine screws, self-tapping screws, and fixings for metal, wood, and composite materials.",
      },
      {
        name: "Washers",
        description:
          "Flat, spring, and locking washers for load distribution and vibration resistance.",
      },
      {
        name: "Anchors",
        description:
          "Concrete and masonry anchors for secure fixing in industrial and construction environments.",
      },
    ],
    applications: [
      "Workshop assembly",
      "Shipyard maintenance",
      "Construction sites",
      "Factory equipment servicing",
    ],
  },
  {
    slug: "engineering-tools-malta",
    title: "Engineering Tools",
    shortTitle: "Engineering Tools",
    h1: "Engineering Tools & Workshop Instruments in Malta",
    seoTitle: "Engineering Tools Malta | Hand & Precision Tools",
    seoDescription:
      "Engineering and workshop tools in Malta — hand tools, precision instruments, and professional equipment for fitters and technicians. Marsa Industrial Area supplier.",
    keywords: [
      "engineering tools Malta",
      "workshop tools Malta",
      "hand tools Malta",
      "precision tools Malta",
      "industrial hand tools Marsa",
      "technician tools Malta",
    ],
    icon: Wrench,
    description:
      "Professional hand tools and precision instruments for engineering workshops.",
    overview:
      "Our engineering tool range supports technicians, fitters, and workshop teams with dependable hand tools and precision equipment. We focus on practical, durable tools suited to daily industrial use.",
    subcategories: [
      {
        name: "Hand Tools",
        description:
          "Spanners, pliers, hammers, and drivers for general workshop and site work.",
      },
      {
        name: "Precision Tools",
        description:
          "Measuring instruments, calipers, and alignment tools for accurate engineering tasks.",
      },
      {
        name: "Workshop Tools",
        description:
          "Vices, cutting tools, and bench equipment for productive workshop operations.",
      },
    ],
    applications: [
      "Mechanical workshops",
      "Maintenance departments",
      "Marine engineering",
      "Industrial technicians",
    ],
  },
  {
    slug: "industrial-hardware-malta",
    title: "Industrial Hardware",
    shortTitle: "Industrial Hardware",
    h1: "Industrial Hardware & Fittings in Malta",
    seoTitle: "Industrial Hardware Malta | Fittings & Steel Hardware",
    seoDescription:
      "Industrial hardware, fittings, and steel accessories in Malta for engineering, fabrication, and manufacturing. Joseph Bezzina & Co Ltd, Marsa Industrial Area.",
    keywords: [
      "industrial hardware Malta",
      "steel hardware Malta",
      "industrial fittings Malta",
      "pipe fittings Malta",
      "fabrication hardware Malta",
      "industrial accessories Marsa",
    ],
    icon: Shield,
    description:
      "Fittings, steel hardware, and industrial accessories for demanding environments.",
    overview:
      "Industrial hardware forms the backbone of installations, fabrications, and equipment builds. We supply fittings and accessories selected for strength, compatibility, and long-term performance in Maltese industrial conditions.",
    subcategories: [
      {
        name: "Fittings",
        description:
          "Pipe, hydraulic, and mechanical fittings for fluid and structural connections.",
      },
      {
        name: "Steel Hardware",
        description:
          "Brackets, plates, and fabricated hardware for structural and mechanical projects.",
      },
      {
        name: "Industrial Accessories",
        description:
          "Clamps, connectors, and support components for equipment and installations.",
      },
    ],
    applications: [
      "Manufacturing plants",
      "Fabrication workshops",
      "Industrial installations",
      "Engineering contractors",
    ],
  },
  {
    slug: "workshop-equipment-malta",
    title: "Workshop Equipment",
    shortTitle: "Workshop Equipment",
    h1: "Workshop Equipment & Maintenance Supplies in Malta",
    seoTitle: "Workshop Equipment Malta | Maintenance & Storage",
    seoDescription:
      "Workshop equipment, storage systems, and maintenance supplies in Malta for factories, fleets, and industrial facilities. Supplier in Marsa — request a quote.",
    keywords: [
      "workshop supplies Malta",
      "workshop equipment Malta",
      "maintenance equipment Malta",
      "workshop storage Malta",
      "industrial maintenance Marsa",
      "factory workshop equipment Malta",
    ],
    icon: Factory,
    description:
      "Maintenance equipment, storage, and workshop systems for organised operations.",
    overview:
      "Efficient workshops depend on the right equipment and organisation. We supply maintenance tools, storage solutions, and workshop systems that help teams work safely and productively.",
    subcategories: [
      {
        name: "Maintenance Equipment",
        description:
          "Tools and equipment for planned maintenance and breakdown response.",
      },
      {
        name: "Storage",
        description:
          "Racking, bins, and storage systems for parts, tools, and consumables.",
      },
      {
        name: "Workshop Systems",
        description:
          "Workbenches, lighting, and layout components for functional workshop spaces.",
      },
    ],
    applications: [
      "In-house maintenance teams",
      "Fleet workshops",
      "Industrial facilities",
      "Technical training workshops",
    ],
  },
  {
    slug: "mechanical-components-malta",
    title: "Mechanical Components",
    shortTitle: "Mechanical Components",
    h1: "Mechanical Components & Bearings in Malta",
    seoTitle: "Mechanical Components Malta | Bearings & Parts",
    seoDescription:
      "Bearings, seals, couplings, and mechanical components in Malta for pumps, motors, and plant equipment. Engineering parts supplier — Marsa Industrial Area.",
    keywords: [
      "bearings Malta",
      "mechanical components Malta",
      "industrial parts Malta",
      "replacement parts Malta",
      "plant maintenance parts Marsa",
      "industrial bearings Malta",
    ],
    icon: Cog,
    description:
      "Bearings, industrial parts, and mechanical accessories for machinery upkeep.",
    overview:
      "Keeping machinery operational requires quality mechanical components. Our range includes bearings and industrial parts used in pumps, motors, conveyors, and general plant equipment.",
    subcategories: [
      {
        name: "Bearings",
        description:
          "Ball, roller, and specialty bearings for rotating equipment and drives.",
      },
      {
        name: "Industrial Parts",
        description:
          "Shafts, couplings, seals, and replacement parts for equipment repair.",
      },
      {
        name: "Mechanical Accessories",
        description:
          "Bushings, keys, and supporting components for assembly and overhaul work.",
      },
    ],
    applications: [
      "Production machinery",
      "Marine equipment",
      "Pump and motor servicing",
      "Plant maintenance",
    ],
  },
  {
    slug: "engineering-consumables-malta",
    title: "Engineering Consumables",
    shortTitle: "Engineering Consumables",
    h1: "Engineering Consumables & Industrial Supply in Malta",
    seoTitle: "Engineering Consumables Malta | Industrial Supply",
    seoDescription:
      "Engineering consumables in Malta — abrasives, lubricants, cutting supplies, and workshop items for daily operations. B2B supplier: Joseph Bezzina & Co Ltd, Marsa.",
    keywords: [
      "engineering supplies Malta",
      "industrial consumables Malta",
      "workshop supplies Malta",
      "abrasives Malta",
      "industrial lubricants Malta",
      "cutting discs Malta",
    ],
    icon: Package,
    description:
      "Consumables and supply items that keep workshops and plants running daily.",
    overview:
      "Engineering consumables are essential for continuous operations. We stock abrasives, cutting supplies, lubricants, and other items that workshops and factories reorder regularly.",
    subcategories: [
      {
        name: "Abrasives & Cutting",
        description:
          "Grinding discs, cutting wheels, and abrasive products for metalwork.",
      },
      {
        name: "Lubricants & Fluids",
        description:
          "Oils, greases, and maintenance fluids for machinery and equipment.",
      },
      {
        name: "General Consumables",
        description:
          "Tapes, adhesives, cleaning products, and everyday workshop supplies.",
      },
    ],
    applications: [
      "Daily workshop operations",
      "Production line support",
      "Field maintenance",
      "Industrial servicing",
    ],
  },
];

export const homeCategoryCards = [
  {
    slug: "fasteners-malta",
    title: "Fasteners",
    description: "Bolts, nuts, screws, washers, and anchors for industrial assembly.",
    icon: Nut,
  },
  {
    slug: "engineering-tools-malta",
    title: "Engineering Tools",
    description: "Hand tools, precision instruments, and workshop equipment.",
    icon: Wrench,
  },
  {
    slug: "industrial-hardware-malta",
    title: "Industrial Hardware",
    description: "Fittings, steel hardware, and industrial accessories.",
    icon: Shield,
  },
  {
    slug: "workshop-equipment-malta",
    title: "Workshop Equipment",
    description: "Maintenance equipment, storage, and workshop systems.",
    icon: Factory,
  },
  {
    slug: "mechanical-components-malta",
    title: "Mechanical Components",
    description: "Bearings, industrial parts, and mechanical accessories.",
    icon: Cog,
  },
  {
    slug: "engineering-consumables-malta",
    title: "Engineering Consumables",
    description: "Abrasives, lubricants, and everyday workshop supplies.",
    icon: Package,
  },
];

export const whyChooseUs = [
  {
    title: "Years of Experience",
    description:
      "Established industrial supply expertise serving Maltese engineering businesses.",
    icon: Layers,
  },
  {
    title: "Reliable Supply",
    description:
      "Consistent stock and dependable sourcing for ongoing project requirements.",
    icon: Box,
  },
  {
    title: "Maltese Industrial Expertise",
    description:
      "Local knowledge of Malta's workshops, shipyards, factories, and contractors.",
    icon: Anchor,
  },
  {
    title: "Fast Response",
    description:
      "Responsive service for urgent enquiries and time-critical supply needs.",
    icon: Settings,
  },
  {
    title: "Trusted Supplier Relationships",
    description:
      "Long-term partnerships built on technical support and professional service.",
    icon: Drill,
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}
