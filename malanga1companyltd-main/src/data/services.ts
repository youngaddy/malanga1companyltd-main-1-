export interface IntegratedService {
  title: string;
  text: string;
}

/**
 * The single source of truth for Malanga 1's integrated services.
 * Order matters: Property Management Services is always listed first.
 */
export const INTEGRATED_SERVICES: IntegratedService[] = [
  {
    title: "Property Management Services",
    text: "End-to-end management of residential, commercial and mixed-use properties for owners and investors.",
  },
  {
    title: "Construction Management",
    text: "We plan and supervise budgets, contractors, materials and timelines from groundbreaking to handover.",
  },
  {
    title: "Engineering Services",
    text: "Structural, civil and site engineering support that keeps every project safe and build-ready.",
  },
  {
    title: "Architectural Services",
    text: "Modern, climate-responsive designs tailored to your land, lifestyle and budget.",
  },
  {
    title: "Land Sales/Rent",
    text: "Verified land and plots available for sale or lease, with clear documentation.",
  },
  {
    title: "Land Demarcations",
    text: "Accurate surveying and boundary demarcation so you know exactly what you own.",
  },
  {
    title: "House Sales/Rent",
    text: "Buy, sell or rent family homes and executive apartments with confidence.",
  },
  {
    title: "Property Documentation Service",
    text: "Title verification, indenture processing and all the legal paperwork handled transparently.",
  },
];
