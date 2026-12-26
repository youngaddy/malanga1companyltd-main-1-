import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { Truck, CheckCircle2, ArrowUpRight, Expand, Images, MessageCircle } from "lucide-react";
import { INTEGRATED_SERVICES, fetchServiceProfiles, type ServiceProfileMap } from "@/data/services";
import { whatsappUrl } from "@/lib/contact";
import * as seo from "@/lib/seo";

export const Route = createFileRoute("/services")({
  loader: async () => {
    const profiles = await fetchServiceProfiles();
    return { profiles };
  },
  head: () => ({
    meta: [
      { title: "Our Services — Malanga 1 Company Limited" },
      {
        name: "description",
        content:
          "Property Management, Construction Management, Engineering, Architectural, Land Sales/Rent, Land Demarcations, House Sales/Rent and Property Documentation Services across Ghana.",
      },
      { property: "og:title", content: "Our Services — Malanga 1 Company Limited" },
      {
        property: "og:description",
        content:
          "Integrated property management, construction, engineering, architectural and real estate services across Ghana.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: seo.canonical("/services") },
      { property: "og:image", content: seo.DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: seo.DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: seo.canonical("/services") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services — Malanga 1 Company Limited",
          itemListElement: [
            ...INTEGRATED_SERVICES.map((service) => service.title),
            "Sea Sand Supply",
            "Aggregate Supply",
            "Gravel Supply",
            "Quarry Dust Supply",
          ].map((name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Service", name, areaServed: "Ghana" },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          seo.breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesPage,
});

interface ServiceCategory {
  icon: typeof Truck;
  title: string;
  items: string[];
  cta?: string;
  ctaLink?: "/properties" | "/contact";
}

const materialCategories: ServiceCategory[] = [
  {
    icon: Truck,
    title: "Construction Materials Supply",
    items: ["Sea Sand", "Aggregate", "Gravel", "Quarry Dust"],
    cta: "Get a quote",
    ctaLink: "/contact",
  },
];

const steps = [
  { num: "01", title: "Consultation", text: "Tell us what you're looking for — plot, house, or rental — and your budget." },
  { num: "02", title: "Site Inspection", text: "We take you to view verified properties that match your needs." },
  { num: "03", title: "Documentation", text: "We handle title processing and all legal paperwork transparently." },
  { num: "04", title: "Handover", text: "You receive your keys or documents — your property, secured." },
];

function serviceImages(profile?: { image?: string; gallery?: string[] }): string[] {
  const list = [profile?.image || "", ...(profile?.gallery || [])].filter(Boolean);
  return Array.from(new Set(list));
}

function ServicesPage() {
  const { profiles } = Route.useLoaderData() as { profiles: ServiceProfileMap };
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  function openServiceImages(serviceTitle: string, images: string[], index = 0) {
    setLightbox({
      items: images.map((src, i) => ({
        src,
        caption: images.length > 1 ? `${serviceTitle} — photo ${i + 1}` : serviceTitle,
      })),
      index,
    });
  }

  return (
    <main className="px-4 pt-28 pb-24 sm:px-6 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl md:mb-20">
          <span className="mb-6 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
            Our Services
          </span>
          <h1 className="mb-6 font-display text-4xl leading-[1] font-bold sm:text-5xl md:text-7xl md:leading-[0.95]">
            Integrated Property <span className="text-clay">Services</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed opacity-70 sm:text-lg">
            From property management and construction to engineering, architecture, real estate
            transactions and documentation — Malanga 1 delivers end-to-end solutions across Ghana,
            from Accra to Tamale and beyond.
          </p>
        </Reveal>

        <Reveal className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Integrated <span className="text-clay">Services</span>
          </h2>
          <p className="mx-auto max-w-lg text-sm opacity-60 sm:text-base">
            One trusted partner for every stage of your property journey.
          </p>
        </Reveal>

        <div className="mb-24 grid gap-6 sm:grid-cols-2 md:mb-32 lg:grid-cols-4">
          {INTEGRATED_SERVICES.map((service, i) => {
            const profile = profiles[service.slug];
            const images = serviceImages(profile);
            const cover = images[0];
            const description = profile?.description?.trim() || service.text;
            const highlights =
              profile?.highlights && profile.highlights.length > 0
                ? profile.highlights
                : service.includes;
            return (
              <Reveal key={service.slug} delay={i * 0.06}>
                <article className="glass-panel group flex h-full flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-clay/5 sm:p-8">
                  {cover ? (
                    <button
                      type="button"
                      onClick={() => openServiceImages(service.title, images)}
                      aria-label={`View images for ${service.title}`}
                      className="relative mb-6 block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted text-left"
                    >
                      <img
                        src={cover}
                        alt={`${service.title} — Malanga 1 Company Limited`}
                        loading="lazy"
                        width={800}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-xl bg-clay text-sm font-bold text-primary-foreground shadow-md">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {images.length > 1 && (
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                          <Images className="size-3.5" /> {images.length} photos
                        </span>
                      )}
                      <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/85 text-earth opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="size-4" />
                      </span>
                    </button>
                  ) : (
                    <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-clay font-bold text-primary-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  )}
                  <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                  <p className="text-sm leading-relaxed opacity-70">{description}</p>
                  <ul className="mt-5 space-y-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed opacity-75">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-clay" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {images.length > 1 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {images.slice(1, 4).map((src, idx) => (
                        <button
                          key={src + idx}
                          type="button"
                          onClick={() => openServiceImages(service.title, images, idx + 1)}
                          aria-label={`View ${service.title} photo ${idx + 2}`}
                          className="size-12 overflow-hidden rounded-xl border border-earth/10 bg-muted"
                        >
                          <img
                            src={src}
                            alt={`${service.title} detail ${idx + 2}`}
                            loading="lazy"
                            width={96}
                            height={96}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                    <Link
                      to="/contact"
                      search={{ service: service.title }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-clay px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                    >
                      Request this service <ArrowUpRight className="size-4" />
                    </Link>
                    <a
                      href={whatsappUrl(`Hello Malanga 1, I'd like to enquire about ${service.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask about ${service.title} on WhatsApp`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-earth/10 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-clay/5"
                    >
                      <MessageCircle className="size-4 text-[#25D366]" /> WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Materials <span className="text-clay">Supply</span>
          </h2>
          <p className="mx-auto max-w-lg text-sm opacity-60 sm:text-base">
            Quality building materials delivered to your site anywhere in Ghana.
          </p>
        </Reveal>

        <div className="mb-24 grid gap-6 md:mb-32 lg:grid-cols-3">
          {materialCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.1}>
              <div className="glass-panel group flex h-full flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-clay/5 sm:p-8">
                <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-clay text-primary-foreground">
                  <cat.icon className="size-5" />
                </div>
                <h3 className="mb-4 text-xl font-bold">{cat.title}</h3>
                <ul className="mb-6 space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed opacity-70">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-clay" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {cat.cta && cat.ctaLink && (
                  <Link
                    to={cat.ctaLink}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-clay"
                  >
                    {cat.cta} <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">How It Works</h2>
          <p className="mx-auto max-w-lg text-sm opacity-60 sm:text-base">
            A simple, transparent process from first call to handover.
          </p>
        </Reveal>

        <div className="mb-20 grid gap-5 sm:gap-6 md:mb-24 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.1} className="rounded-3xl border border-earth/10 p-6 sm:p-8">
              <span className="mb-4 block font-display text-4xl font-bold text-clay/30">
                {s.num}
              </span>
              <h4 className="mb-2 text-lg font-bold">{s.title}</h4>
              <p className="text-sm leading-relaxed opacity-60">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass-strong flex flex-col items-center justify-between gap-6 rounded-[2rem] p-8 text-center shadow-xl sm:gap-8 sm:rounded-[2.5rem] sm:p-10 md:flex-row md:p-14 md:text-left">
          <div>
            <h3 className="mb-2 font-display text-2xl font-bold sm:text-3xl">
              Ready to start your property journey?
            </h3>
            <p className="text-sm opacity-60 sm:text-base">Speak with our team today - consultation is free.</p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-2xl bg-clay px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 sm:px-8 sm:py-4 sm:text-base"
          >
            Book Consultation
          </Link>
        </Reveal>

      </div>

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onChange={(index) => setLightbox((current) => (current ? { ...current, index } : current))}
        />
      )}
    </main>
  );
}
