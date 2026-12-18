// Central contact details for Malanga 1 Company Limited
export const COMPANY_NAME = "Malanga 1 Company Limited";
export const COMPANY_SHORT = "MALANGA 1";

// Primary (Accra - head office)
export const PHONE_DISPLAY = "053 400 7070";
export const PHONE_TEL = "+233534007070";
export const WHATSAPP_NUMBER = "233534007070"; // international, no +

// Secondary (Tamale)
export const PHONE_TAMALE_DISPLAY = "020 260 2410";
export const PHONE_TAMALE_TEL = "+233202602410";

export const EMAIL = "Mallanga1ltd@gmail.com";

export const MAIN_OFFICE = {
  label: "Headquarters (Accra)",
  lines: ["Accra, North Legon", "Ghana"],
  phone: PHONE_DISPLAY,
  phoneTel: PHONE_TEL,
};

export const TAMALE_OFFICES = [
  {
    label: "Tamale Office",
    lines: ["Naa Luro Estates (Choggu Yapalsi)", "Kumbungu Main Road", "Tamale, Ghana"],
    phone: PHONE_TAMALE_DISPLAY,
    phoneTel: PHONE_TAMALE_TEL,
  },
  {
    label: "Jisonaayili Branch",
    lines: ["Jisonaayili New Market", "Tamale, Ghana"],
    phone: "",
    phoneTel: "",
  },
];

// Backwards-compatible primary address (used by SEO / schemas)
export const ADDRESS = MAIN_OFFICE.lines;

export const TIKTOK_URL = "https://www.tiktok.com/@hajjmalanga1";
export const FACEBOOK_URL = "https://web.facebook.com/profile.php?id=61587265145984";
export const INSTAGRAM_URL = "https://instagram.com/malanga1companyltd";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const GHANA_REGIONS = [
  "Greater Accra Region",
  "Ashanti Region",
  "Northern Region",
  "Upper East Region",
  "Upper West Region",
  "North East Region",
  "Savannah Region",
  "Oti Region",
  "Bono Region",
  "Bono East Region",
  "Ahafo Region",
  "Western Region",
  "Western North Region",
  "Central Region",
  "Eastern Region",
  "Volta Region",
] as const;

export const PROPERTY_TYPES = [
  { label: "All Types", value: "all" },
  { label: "Plot of Land", value: "plot" },
  { label: "Residential", value: "residential" },
  { label: "Industrial", value: "industrial" },
  { label: "Commercial", value: "commercial" },
  { label: "Mixed Use Properties", value: "mixed-use" },
  { label: "Houses", value: "house" },
] as const;

export type PropertyTypeFilter = (typeof PROPERTY_TYPES)[number]["value"];

