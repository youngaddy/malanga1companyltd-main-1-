import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { resolveImageUrl } from "@/data/properties";

export interface IntegratedService {
  slug: string;
  title: string;
  text: string;
  includes: string[];
}

/**
 * The single source of truth for Malanga 1's integrated services.
 * Order matters: Property Management Services is always listed first.
 * The `slug` is also the Firestore document id in the `serviceProfiles`
 * collection, where the admin dashboard stores each service's images.
 */
export const INTEGRATED_SERVICES: IntegratedService[] = [
  {
    slug: "property-management",
    title: "Property Management Services",
    text: "End-to-end management of residential, commercial and mixed-use properties for owners and investors.",
    includes: [
      "Tenant screening and placement",
      "Rent collection and financial reporting",
      "Routine maintenance and repairs",
      "Property inspections and condition reports",
      "Lease renewals and tenant relations",
    ],
  },
  {
    slug: "construction-management",
    title: "Construction Management",
    text: "We plan and supervise budgets, contractors, materials and timelines from groundbreaking to handover.",
    includes: [
      "Project planning and budgeting",
      "Contractor and supplier coordination",
      "Site supervision and quality control",
      "Material procurement and scheduling",
      "Timeline tracking through to handover",
    ],
  },
  {
    slug: "engineering-services",
    title: "Engineering Services",
    text: "Structural, civil and site engineering support that keeps every project safe and build-ready.",
    includes: [
      "Structural and civil engineering design",
      "Site assessment and feasibility studies",
      "Structural drawings and calculations",
      "Construction supervision and inspections",
      "Safety and building-code compliance",
    ],
  },
  {
    slug: "architectural-services",
    title: "Architectural Services",
    text: "Modern, climate-responsive designs tailored to your land, lifestyle and budget.",
    includes: [
      "Concept design and space planning",
      "3D visualisations and renderings",
      "Working drawings and permit support",
      "Interior layout and finishes",
      "Renovation and extension design",
    ],
  },
  {
    slug: "land-sales-rent",
    title: "Land Sales/Rent",
    text: "Verified land and plots available for sale or lease, with clear documentation.",
    includes: [
      "Verified plots with clean documentation",
      "Flexible plots for sale or lease",
      "Site inspections and guided tours",
      "Clear pricing with no hidden fees",
      "Title and indenture support",
    ],
  },
  {
    slug: "land-demarcations",
    title: "Land Demarcations",
    text: "Accurate surveying and boundary demarcation so you know exactly what you own.",
    includes: [
      "Boundary survey and pegging",
      "Plot measurement and site plans",
      "Conflict and encroachment checks",
      "Documentation of demarcated boundaries",
      "Coordination with licensed surveyors",
    ],
  },
  {
    slug: "house-sales-rent",
    title: "House Sales/Rent",
    text: "Buy, sell or rent family homes and executive apartments with confidence.",
    includes: [
      "Family homes and executive apartments",
      "Guided property viewings",
      "Rental management and tenant placement",
      "Sale negotiation and handover support",
      "Lease and tenancy documentation",
    ],
  },
  {
    slug: "property-documentation",
    title: "Property Documentation Service",
    text: "Title verification, indenture processing and all the legal paperwork handled transparently.",
    includes: [
      "Title search and verification",
      "Indenture preparation and processing",
      "Land registry and registration support",
      "Transfer and ownership documentation",
      "Secure document handover",
    ],
  },
];

export interface ServiceProfile {
  id: string;
  title: string;
  description: string;
  image: string;
  gallery: string[];
  highlights: string[];
  order: number;
}

export type ServiceProfileMap = Record<string, ServiceProfile>;

/**
 * Loads the admin-managed images, description and highlights for each service.
 * Missing profiles fall back to the built-in service text and highlights.
 */
export async function fetchServiceProfiles(): Promise<ServiceProfileMap> {
  try {
    const snapshot = await getDocs(collection(db, "serviceProfiles"));
    const profiles: ServiceProfileMap = {};
    snapshot.forEach((d) => {
      const data = d.data() as Partial<ServiceProfile>;
      const gallery = Array.isArray(data.gallery)
        ? data.gallery.filter(Boolean).map((url) => resolveImageUrl(String(url)))
        : [];
      const highlights = Array.isArray(data.highlights)
        ? data.highlights.map((item) => String(item)).filter(Boolean)
        : [];
      profiles[d.id] = {
        id: d.id,
        title: data.title || "",
        description: data.description || "",
        image: data.image ? resolveImageUrl(String(data.image)) : "",
        gallery,
        highlights,
        order: Number(data.order ?? 0),
      };
    });
    return profiles;
  } catch (error) {
    console.warn("Could not load service profiles from Firestore:", error);
    return {};
  }
}
