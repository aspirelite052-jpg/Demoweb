/**
 * Malta-focused keyword clusters for industrial & engineering supply SEO.
 * Use page-specific arrays; avoid stuffing every page with the full list.
 */
export const keywordClusters = {
  core: [
    "industrial equipment Malta",
    "engineering supplies Malta",
    "industrial hardware Malta",
    "industrial supplier Malta",
    "engineering distributor Malta",
  ],
  local: [
    "industrial supplier Marsa",
    "engineering supplies Marsa",
    "Marsa Industrial Area supplier",
    "industrial equipment Marsa Malta",
  ],
  products: [
    "fasteners Malta",
    "engineering tools Malta",
    "workshop supplies Malta",
    "workshop equipment Malta",
    "mechanical components Malta",
    "industrial consumables Malta",
  ],
  audience: [
    "B2B industrial supplier Malta",
    "contractor supplies Malta",
    "shipyard supplies Malta",
    "factory maintenance supplies Malta",
  ],
  brand: [
    "Joseph Bezzina",
    "Joseph Bezzina & Co Ltd",
    "jbezzina industrial supplies",
  ],
} as const;

export const homeKeywords = [
  ...keywordClusters.core,
  ...keywordClusters.local.slice(0, 2),
  ...keywordClusters.products.slice(0, 4),
  "industrial equipment supplier Malta",
  "engineering hardware Malta",
];

export const aboutKeywords = [
  "industrial supplier Malta",
  "engineering distributor Marsa",
  "Joseph Bezzina & Co Ltd",
  "industrial equipment supplier Malta history",
  ...keywordClusters.local,
];

export const productsHubKeywords = [
  ...keywordClusters.core,
  ...keywordClusters.products,
  "industrial product categories Malta",
  "engineering product supplier Malta",
];

export const contactKeywords = [
  "contact industrial supplier Malta",
  "Joseph Bezzina Marsa address",
  "engineering supplies Marsa phone",
  ...keywordClusters.local,
];

export const quoteKeywords = [
  "industrial equipment quote Malta",
  "engineering supplies quotation Malta",
  "B2B industrial quote Marsa",
  "fasteners quote Malta",
  ...keywordClusters.core.slice(0, 3),
];
