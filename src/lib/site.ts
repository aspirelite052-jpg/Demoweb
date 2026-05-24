export const siteConfig = {
  name: "Joseph Bezzina & Co Ltd",
  shortName: "Joseph Bezzina & Co",
  legalName: "Joseph Bezzina & Co Ltd",
  url: "https://jbezzina.store",
  description:
    "Joseph Bezzina & Co Ltd supplies industrial equipment, engineering tools, fasteners, and workshop hardware in Malta. B2B supplier in Marsa Industrial Area for contractors, workshops, shipyards, and manufacturers.",
  tagline:
    "Industrial equipment & engineering supplies — Marsa, Malta",
  locale: "en_MT",
  language: "en-MT",
  address: {
    street: "5/6 Triq Aldo Moro",
    city: "Marsa",
    postalCode: "MRS 9065",
    country: "MT",
    countryName: "Malta",
    region: "Marsa Industrial Area",
  },
  geo: {
    latitude: 35.8764,
    longitude: 14.4953,
  },
  phones: ["+356 2122 6647", "+356 2122 6648", "+356 2124 3085"],
  emails: ["jason@jbezzina.com", "clayton@jbezzina.com"],
  businessHours: {
    weekdays: "Monday – Friday: 7:30 AM – 4:30 PM",
    saturday: "Saturday: 7:30 AM – 12:00 PM",
    sunday: "Sunday: Closed",
  },
  openingHoursSpecification: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "16:30",
    },
    { dayOfWeek: "Saturday", opens: "07:30", closes: "12:00" },
  ],
  serviceAreas: [
    "Marsa",
    "Valletta",
    "Birkirkara",
    "Mosta",
    "Qormi",
    "Hal Far",
    "Birzebbuga",
    "Malta",
    "Gozo",
  ],
  industriesServed: [
    "Contractors",
    "Engineering companies",
    "Workshops",
    "Shipyards",
    "Factories",
    "Maintenance teams",
    "Construction companies",
  ],
  social: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.0!2d14.4953!3d35.8764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzVcsDUyJzM1LjAiTiAxNMKwMjknNDMuMSJF!5e0!3m2!1sen!2smt!4v1",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Joseph+Bezzina+%26+Co+Ltd+5%2F6+Triq+Aldo+Moro+Marsa+Malta",
  ogImage: "/og-image.jpg",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Request a Quote" },
] as const;

export function formatPhoneTel(phone: string): string {
  return phone.replace(/\s/g, "");
}

export const fullAddressLine = `${siteConfig.address.street}, ${siteConfig.address.city} ${siteConfig.address.postalCode}, ${siteConfig.address.countryName}`;
