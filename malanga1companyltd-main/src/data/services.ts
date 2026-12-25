import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { resolveImageUrl } from "@/data/properties";

export interface IntegratedService {
  slug: string;
  title: string;
  text: string;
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
  },
  {
    slug: "construction-management",
    title: "Construction Management",
    text: "We plan and supervise budgets, contractors, materials and timelines from groundbreaking to handover.",
  },
  {
    slug: "engineering-services",
    title: "Engineering Services",
    text: "Structural, civil and site engineering support that keeps every project safe and build-ready.",
  },
  {
    slug: "architectural-services",
    title: "Architectural Services",
    text: "Modern, climate-responsive designs tailored to your land, lifestyle and budget.",
  },
  {
    slug: "land-sales-rent",
    title: "Land Sales/Rent",
    text: "Verified land and plots available for sale or lease, with clear documentation.",
  },
  {
    slug: "land-demarcations",
    title: "Land Demarcations",
    text: "Accurate surveying and boundary demarcation so you know exactly what you own.",
  },
  {
    slug: "house-sales-rent",
    title: "House Sales/Rent",
    text: "Buy, sell or rent family homes and executive apartments with confidence.",
  },
  {
    slug: "property-documentation",
    title: "Property Documentation Service",
    text: "Title verification, indenture processing and all the legal paperwork handled transparently.",
  },
];

export interface ServiceProfile {
  id: string;
  title: string;
  description: string;
  image: string;
  gallery: string[];
  order: number;
}

export type ServiceProfileMap = Record<string, ServiceProfile>;

/**
 * Loads the admin-managed images and optional description for each service.
 * Missing profiles simply mean the service falls back to its text-only card.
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
      profiles[d.id] = {
        id: d.id,
        title: data.title || "",
        description: data.description || "",
        image: data.image ? resolveImageUrl(String(data.image)) : "",
        gallery,
        order: Number(data.order ?? 0),
      };
    });
    return profiles;
  } catch (error) {
    console.warn("Could not load service profiles from Firestore:", error);
    return {};
  }
}
