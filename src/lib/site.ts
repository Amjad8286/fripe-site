/**
 * Single source of truth for company facts.
 * All values below are taken from the official Fripe / Dynamic Enterprises brand assets.
 * Items marked TODO are not present in the supplied materials and must be confirmed before launch.
 */
export const site = {
  name: "Fripe",
  legalName: "M/s. Dynamic Enterprises",
  tagline: "Industrial Wipers",
  slogan: "Your trusted industrial wiper partner.",
  description:
    "Fripe (M/s. Dynamic Enterprises) is a manufacturer and bulk supplier of industrial cotton wipers — colour & white t-shirt, hosiery & terry towel, sweat shirt & fleece, light & heavy cotton, and flannel & printed wipers. 20+ years of experience, warehouses across India, and export-ready PAN-India & international supply.",
  url: "https://fripe.uk",
  email: "sales@fripe.uk",
  emailAlt: "fripe.uk@gmail.com",
  // Two published numbers from the brand assets.
  phone: "+91 96806 39240",
  phoneHref: "+919680639240",
  phoneAlt: "+91 72767 79042",
  phoneAltHref: "+917276779042",
  whatsapp: "919680639240", // international format, no +, for wa.me links
  // The brand assets state "20+ Years Industry Experience" but no exact year.
  yearsExperience: 20,
  // TODO: confirm the exact founding / company-registration year.
  hours: "Mon–Sat · 9:00 AM – 7:00 PM IST",
  address: {
    // Head office.
    // TODO: confirm the full street address / pincode for the Mumbai head office.
    street: "",
    city: "Mumbai",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
  },
  // Stocking warehouses across India.
  warehouses: ["Gandhidham", "Panipat", "Baddi", "Paonta Sahib"],
  team: [
    { name: "Imran Solanki", role: "Managing Director" },
    { name: "Mobasshir Hasan", role: "Business Development Manager" },
  ],
  // TODO: add real social profile URLs when available (none supplied in the brand assets).
  social: {} as Record<string, string>,
} as const;

export const stats = [
  { value: 20, suffix: "+", label: "Years of experience", sub: "Two decades in textile wipers" },
  { value: 4, suffix: "", label: "Warehouses across India", sub: "Gandhidham · Panipat · Baddi · Paonta Sahib" },
  { value: 5, suffix: "", label: "Wiper product lines", sub: "Cotton, hosiery, fleece, flannel & more" },
  { value: 100, suffix: "%", label: "Quality you can trust", sub: "Sorted, graded & inspected supply" },
] as const;

export const advantages = [
  { title: "Consistent quality", body: "Every batch is sorted, graded and inspected so you receive clean, absorbent, lint-controlled wipers you can rely on." },
  { title: "Bulk supply on demand", body: "Stock held across four warehouses keeps large and repeat orders moving without delays." },
  { title: "Full range of grades", body: "T-shirt, hosiery, terry towel, fleece, flannel and cotton wipers — one supplier for every grade." },
  { title: "PAN-India delivery", body: "Dispatch from Gandhidham, Panipat, Baddi and Paonta Sahib for fast reach across the country." },
  { title: "Export ready", body: "Experienced in international supply, with packing and documentation suited to container loads." },
  { title: "20+ years of experience", body: "Two decades supplying industrial cotton wipers to manufacturers, workshops and exporters." },
] as const;

export const industries = [
  { name: "Automotive & garages", note: "Oil, grease & surface wiping" },
  { name: "Printing & packaging", note: "Press cleaning & ink wiping" },
  { name: "Engineering & manufacturing", note: "Machinery & maintenance wiping" },
  { name: "Paint & coatings", note: "Spill control & surface finishing" },
  { name: "Hospitality & facilities", note: "Cleaning & housekeeping" },
  { name: "Exporters & wholesalers", note: "Bulk cotton wiper supply" },
] as const;

export const mainNav = [
  { label: "Products", href: "/products" },
  { label: "Process", href: "/#process" },
  { label: "Why Fripe", href: "/#why" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
