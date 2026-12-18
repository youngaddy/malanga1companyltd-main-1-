import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Map, List } from "lucide-react";
import { z } from "zod";
import { fetchProperties, type Property } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/Reveal";
import * as seo from "@/lib/seo";
import { GHANA_REGIONS, PROPERTY_TYPES } from "@/lib/contact";

const searchSchema = z.object({
  type: z.string().optional(),
  location: z.string().optional(),
});

export const Route = createFileRoute("/properties/")({
  validateSearch: searchSchema,
  loader: async () => {
    const properties = await fetchProperties();
    return { properties };
  },
  head: () => ({
    meta: [
      { title: "Properties | Land, Houses & Real Estate Across Ghana" },
      {
        name: "description",
        content:
          "Browse verified land, houses, residential, commercial and mixed-use properties across Ghana. Full documentation on every listing.",
      },
      { property: "og:title", content: "Properties | Land, Houses & Real Estate Across Ghana" },
      {
        property: "og:description",
        content: "Verified property listings across all 16 regions of Ghana.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: seo.canonical("/properties") },
      { property: "og:image", content: seo.DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: seo.DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: seo.canonical("/properties") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Malanga 1 Property Listings",
          itemListElement: [],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          seo.breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Properties", path: "/properties" },
          ]),
        ),
      },
    ],
  }),
  component: PropertiesPage,
});

const filters = [
  { label: "All Listings", value: "all" },
  { label: "Plot of Land", value: "plot" },
  { label: "Houses", value: "house" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Industrial", value: "industrial" },
  { label: "Mixed Use", value: "mixed-use" },
  { label: "Rentals", value: "rental" },
];

function PropertiesPage() {
  const { properties } = Route.useLoaderData() as { properties: Property[] };
  const { type, location } = Route.useSearch();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [draftType, setDraftType] = useState(type ?? "all");
  const [draftLocation, setDraftLocation] = useState(location ?? "Anywhere");

  useEffect(() => {
    setDraftType(type ?? "all");
    setDraftLocation(location ?? "Anywhere");
  }, [type, location]);

  const list = useMemo(() => {
    const matchesType = (p: Property) => {
      if (!type || type === "all") return true;
      // "Residential" covers houses and rentals in our catalogue
      if (type === "residential")
        return p.type === "house" || p.type === "rental" || p.type === "residential";
      return p.type === type;
    };
    return properties.filter((p) => {
      const typeOk = matchesType(p);
      const locOk =
        !location || location === "Anywhere"
          ? true
          : (p.location || "").toLowerCase().includes(location.toLowerCase()) ||
            location.toLowerCase().includes((p.location || "").toLowerCase());
      return typeOk && locOk;
    });
  }, [type, location, properties]);

  const applySearch = () => {
    navigate({
      to: "/properties",
      search: {
        type: draftType !== "all" ? draftType : undefined,
        location: draftLocation !== "Anywhere" ? draftLocation : undefined,
      },
    });
  };

  return (
    <main className="px-6 pt-40 pb-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl">
          <span className="mb-6 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
            Portfolio
          </span>
          <h1 className="mb-6 font-display text-5xl leading-[0.95] font-bold md:text-7xl">
            Our <span className="text-clay">Properties</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed opacity-70">
            Verified land, houses, residential, commercial and mixed-use properties across Ghana —
            every listing backed by full documentation.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="glass-panel mb-8 flex w-full flex-col gap-2 rounded-2xl p-3 shadow-lg sm:flex-row sm:items-center sm:rounded-full sm:p-2">
          <div className="flex-1 px-3 sm:px-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">
              Location
            </p>
            <select
              value={draftLocation}
              onChange={(e) => setDraftLocation(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-sm font-medium outline-none"
            >
              <option value="Anywhere">Anywhere in Ghana</option>
              {GHANA_REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden h-8 w-px bg-border/50 mx-1 sm:mx-2 sm:block" />
          <div className="flex-1 px-3 sm:px-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">
              Property Type
            </p>
            <select
              value={draftType}
              onChange={(e) => setDraftType(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-sm font-medium outline-none"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={applySearch}
            className="rounded-full bg-clay px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:px-8"
          >
            Search
          </button>
        </Reveal>

        <Reveal delay={0.1} className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-clay/20 bg-clay/5 px-5 py-4 text-sm">
          <span className="font-semibold text-clay">
            {location && location !== "Anywhere" ? `Showing results in ${location}` : "Showing results across Ghana"}
          </span>
          <span className="opacity-60">
            All Malanga 1 integrated services — property management, construction management,
            engineering, architectural, land and house sales/rent, land demarcation, property
            documentation and materials supply — are available in every region we serve.
          </span>
          <Link to="/services" className="font-semibold text-clay underline-offset-4 hover:underline">
            View services
          </Link>
        </Reveal>

        <div className="mb-8 flex items-center justify-between">
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            {filters.map((f) => {
              const active = f.value === "all" ? !type : type === f.value;
              return (
                <Link
                  key={f.label}
                  to="/properties"
                  search={{
                    ...(f.value && f.value !== "all" ? { type: f.value } : {}),
                    ...(location ? { location } : {}),
                  }}
                  className={
                    active
                      ? "rounded-full bg-earth px-6 py-3 text-sm font-semibold text-earth-foreground"
                      : "glass-panel rounded-full px-6 py-3 text-sm font-semibold transition-colors hover:bg-clay/5"
                  }
                >
                  {f.label}
                </Link>
              );
            })}
          </Reveal>
          
          <Reveal delay={0.1} className="hidden md:flex glass-panel rounded-full p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${viewMode === "list" ? "bg-clay text-primary-foreground" : "hover:bg-clay/10"}`}
            >
              <List className="size-4" /> List
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${viewMode === "map" ? "bg-clay text-primary-foreground" : "hover:bg-clay/10"}`}
            >
              <Map className="size-4" /> Map View
            </button>
          </Reveal>
        </div>

        {viewMode === "list" ? (
          list.length === 0 ? (
            <Reveal className="glass-panel rounded-3xl p-10 text-center">
              <h3 className="mb-2 font-display text-2xl font-bold">No listings match your search</h3>
              <p className="mx-auto mb-6 max-w-md opacity-60">
                We don't have a {type && type !== "all" ? `"${type}"` : ""} listing
                {location && location !== "Anywhere" ? ` in ${location}` : ""} right now. Tell us
                what you need and we'll source it for you.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/properties"
                  className="rounded-full bg-clay px-6 py-3 text-sm font-bold text-primary-foreground"
                >
                  Clear filters
                </Link>
                <Link
                  to="/contact"
                  className="glass-panel rounded-full px-6 py-3 text-sm font-semibold"
                >
                  Make an enquiry
                </Link>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => (
                <Link key={p.id} to="/properties/$id" params={{ id: p.id }} className="block">
                  <PropertyCard property={p} delay={(i % 3) * 0.1} />
                </Link>
              ))}
            </div>
          )
        ) : (
          <Reveal className="w-full h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
             <iframe
                src="https://www.google.com/maps?q=Ghana&z=6&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute top-6 left-6 glass-strong p-4 rounded-2xl max-w-xs">
                <h3 className="font-display font-bold text-lg mb-1">Interactive Map</h3>
                <p className="text-sm opacity-70">
                  Showing {list.length} {list.length === 1 ? "property" : "properties"}
                  {location && location !== "Anywhere" ? ` in ${location}` : " across Ghana"}.
                </p>
              </div>
          </Reveal>
        )}

        <Reveal className="glass-strong mt-24 flex flex-col items-center justify-between gap-8 rounded-[2.5rem] p-10 text-center shadow-xl md:flex-row md:p-14 md:text-left">
          <div>
            <h3 className="mb-2 font-display text-3xl font-bold">
              Didn't find what you're looking for?
            </h3>
            <p className="opacity-60">
              Tell us your budget and preferred area — we'll source it for you.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-2xl bg-clay px-8 py-4 font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            Make an Enquiry
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
