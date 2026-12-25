import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { Phone, MessageCircle, Mail, Expand, ArrowUpRight } from "lucide-react";
import aboutTeam from "@/assets/team_new.jpg";
import founderAsset from "@/assets/founder_new.jpg";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, whatsappUrl } from "@/lib/contact";
import { fetchStats, type Stat } from "@/data/site-content";
import { fetchAlliances, fetchTeamAlbum, type Alliance, type TeamAlbumItem } from "@/data/about";
import { canonical, DEFAULT_OG_IMAGE, organizationJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [stats, alliances, teamAlbum] = await Promise.all([
      fetchStats(),
      fetchAlliances(),
      fetchTeamAlbum(),
    ]);
    return { stats, alliances, teamAlbum };
  },
  head: () => ({
    meta: [
      { title: "About Malanga 1 | Trusted Real Estate Developer in Ghana" },
      {
        name: "description",
        content:
          "Malanga 1 Company Limited is a trusted real estate developer in Ghana — built on transparency, integrity and verified land documentation across every region.",
      },
      { property: "og:title", content: "About Malanga 1 | Trusted Real Estate Developer in Ghana" },
      {
        property: "og:description",
        content: "A trusted real estate developer serving clients across Ghana.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/about") },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: canonical("/about") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ),
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    title: "Transparency",
    text: "Every plot we sell comes with verified documentation. No hidden fees, no double sales, no surprises.",
  },
  {
    title: "Integrity",
    text: "We build long-term relationships with our clients — trust is the foundation of everything we do.",
  },
  {
    title: "Community",
    text: "We are proudly Ghanaian, developing communities across Ghana one estate at a time.",
  },
];

const fallbackAlbum: TeamAlbumItem[] = [
  {
    id: "default-founder",
    image: founderAsset,
    caption: "Alhaji Malanga — Founder & Managing Director",
    category: "Leadership",
    order: 0,
  },
  {
    id: "default-team",
    image: aboutTeam,
    caption: "The Malanga 1 team",
    category: "Our Team",
    order: 1,
  },
];

function AboutPage() {
  const { stats, alliances, teamAlbum } = Route.useLoaderData() as {
    stats: Stat[];
    alliances: Alliance[];
    teamAlbum: TeamAlbumItem[];
  };
  const album = teamAlbum.length ? teamAlbum : fallbackAlbum;
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  function openAlbum(index: number) {
    setLightbox({
      items: album.map((item) => ({
        src: item.image,
        caption: item.caption || item.category || "Malanga 1 team album",
      })),
      index,
    });
  }

  return (
    <main className="px-4 pt-28 pb-24 sm:px-6 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 grid items-center gap-12 md:mb-24 md:gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="mb-6 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
              Our Story
            </span>
            <h1 className="mb-6 font-display text-4xl leading-[1] font-bold sm:text-5xl md:text-7xl md:leading-[0.95]">
              About <span className="text-clay">Malanga 1</span>
            </h1>
            <p className="mb-6 max-w-xl text-base leading-relaxed opacity-70 sm:text-lg">
              Malanga 1 Company Limited is a real estate development company with its head office in
              Accra, North Legon and branches in Tamale. We specialize in the sale of land and plots, houses
              for sale, and property services — serving families, investors and businesses across Ghana.
            </p>
            <p className="max-w-xl text-sm leading-relaxed opacity-70 sm:text-base">
              Founded on the belief that property ownership should be safe and simple, we've grown
              into one of Ghana's most trusted developers, delivering verified plots and
              quality homes with complete documentation every time.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <img
              src={aboutTeam}
              alt="The Malanga 1 team reviewing development plans"
              loading="lazy"
              width={1200}
              height={900}
              className="w-full rounded-[2rem] object-cover shadow-2xl sm:rounded-[2.5rem]"
            />
            <div className="glass-strong animate-float-slow absolute -bottom-6 left-2 rounded-[1.5rem] p-4 shadow-xl sm:-bottom-8 sm:left-4 sm:rounded-[2rem] sm:p-6 md:-left-10">
              <p className="font-display text-xl font-bold text-clay sm:text-2xl">Accra &amp; Tamale</p>
              <p className="text-xs opacity-60 sm:text-sm">Serving All Regions of Ghana</p>
            </div>
          </Reveal>
        </div>


        {/* Founder */}
        <section className="mb-20 md:mb-24">
          <Reveal className="mb-10 max-w-2xl md:mb-12">
            <span className="mb-4 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
              Leadership
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">
              Meet the <span className="text-clay">Founder</span>
            </h2>
          </Reveal>

          <div className="grid gap-8 md:gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-[2rem] bg-muted shadow-2xl sm:rounded-[2.5rem]">
                <img
                  src={founderAsset}
                  alt="Alhaji Malanga — Founder & Managing Director of Malanga 1 Company Limited"
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full object-cover"
                />
                <div className="glass-strong absolute right-3 bottom-3 left-3 rounded-2xl px-4 py-3 sm:right-4 sm:bottom-4 sm:left-4 sm:px-5 sm:py-4">
                  <p className="font-display text-lg font-bold sm:text-xl">Alhaji Malanga</p>
                  <p className="text-xs tracking-wider uppercase opacity-60">
                    Founder & Managing Director
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-3">
              <p className="mb-5 text-base leading-relaxed opacity-75 sm:text-lg">
                "I founded Malanga 1 Company Limited to give families across Ghana a straight,
                honest path to owning land and a home. For too long, buyers have had to worry
                about double sales, missing documents and broken promises. We built this company to
                change that — one verified plot, one delivered home at a time."
              </p>
              <p className="mb-8 text-sm leading-relaxed opacity-70 sm:text-base">
                With over a decade of experience across land acquisition, titling and residential
                development in Ghana, our founder personally oversees every major project — from
                the first site visit to the final handover.
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                <a
                  href={whatsappUrl("Hello, I'd like to speak with the Malanga 1 team.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-base"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-clay px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-base"
                >
                  <Phone className="size-4" /> {PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="glass-panel inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors hover:bg-clay/5 sm:px-6 sm:py-3 sm:text-base"
                >
                  <Mail className="size-4" /> Email
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Team Album */}
        <section className="mb-20 md:mb-24">
          <Reveal className="mb-10 max-w-2xl md:mb-12">
            <span className="mb-4 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
              Our People
            </span>
            <h2 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
              Team <span className="text-clay">Album</span>
            </h2>
            <p className="text-sm opacity-60 sm:text-base">
              Moments with our leadership, team members and the communities we serve across Ghana.
              Tap any photo to view it full-screen.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {album.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 0.08} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => openAlbum(i)}
                  aria-label={`View ${item.caption || "team album photo"} full-screen`}
                  className="group relative block w-full overflow-hidden rounded-[2rem] bg-muted text-left shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.caption || "Malanga 1 team album"}
                    loading="lazy"
                    width={960}
                    height={720}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="glass-strong absolute top-4 right-4 grid size-10 place-items-center rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="size-4" />
                  </span>
                  {(item.category || item.caption) && (
                    <div className="absolute right-4 bottom-4 left-4 translate-y-2 rounded-2xl bg-black/55 px-5 py-3 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.category && (
                        <p className="text-[10px] font-bold tracking-widest uppercase opacity-75">
                          {item.category}
                        </p>
                      )}
                      {item.caption && <p className="text-sm font-semibold">{item.caption}</p>}
                    </div>
                  )}
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="mb-20 grid grid-cols-2 gap-4 sm:gap-6 md:mb-24 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.id}
              delay={i * 0.08}
              className="glass-panel rounded-2xl p-5 text-center sm:rounded-3xl sm:p-8"
            >
              <p className="mb-2 font-display text-3xl font-bold text-clay sm:text-4xl md:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs font-medium tracking-widest uppercase opacity-60 sm:text-sm">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">What We Stand For</h2>
        </Reveal>

        <div className="mb-20 grid gap-5 sm:gap-6 md:mb-24 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.1}
              className="rounded-3xl border border-earth/10 p-7 sm:p-10"
            >
              <h3 className="mb-3 font-display text-xl font-bold text-clay sm:text-2xl">{v.title}</h3>
              <p className="text-sm leading-relaxed opacity-60 sm:text-base">{v.text}</p>
            </Reveal>
          ))}
        </div>

        {/* Alliances */}
        {alliances.length > 0 && (
          <section className="mb-20 md:mb-24">
            <Reveal className="mb-10 max-w-2xl md:mb-12">
              <span className="mb-4 inline-block rounded-full bg-clay/10 px-4 py-1.5 text-xs font-bold tracking-widest text-clay uppercase">
                Working Together
              </span>
              <h2 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
                Our <span className="text-clay">Alliances</span>
              </h2>
              <p className="text-sm opacity-60 sm:text-base">
                Partners, institutions and organisations we work with to deliver trusted property
                solutions across Ghana.
              </p>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {alliances.map((partner, i) => {
                const content = (
                  <>
                    {partner.image ? (
                      <div className="mb-5 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
                        <img
                          src={partner.image}
                          alt={partner.name || "Alliance partner"}
                          loading="lazy"
                          width={480}
                          height={300}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mb-5 grid h-40 place-items-center rounded-2xl bg-clay/10 font-display text-3xl font-bold text-clay">
                        {(partner.name || "M").slice(0, 1)}
                      </div>
                    )}
                    <h3 className="mb-2 text-xl font-bold">{partner.name}</h3>
                    {partner.description && (
                      <p className="text-sm leading-relaxed opacity-70">{partner.description}</p>
                    )}
                    {partner.website && (
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay">
                        Visit website <ArrowUpRight className="size-4" />
                      </span>
                    )}
                  </>
                );
                return (
                  <Reveal key={partner.id} delay={i * 0.08}>
                    {partner.website ? (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-panel flex h-full flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-clay/5 sm:p-8"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
                        {content}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}

        <Reveal className="glass-strong flex flex-col items-center justify-between gap-6 rounded-[2rem] p-8 text-center shadow-xl sm:gap-8 sm:rounded-[2.5rem] sm:p-10 md:flex-row md:p-14 md:text-left">
          <div className="min-w-0">
            <h3 className="mb-2 font-display text-2xl font-bold sm:text-3xl">Come see for yourself.</h3>
            <p className="text-sm break-words opacity-60 sm:text-base">
              Visit us at our Accra (North Legon) or Tamale offices — or book a free site tour.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-2xl bg-clay px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 sm:px-8 sm:py-4 sm:text-base"
          >
            Get in Touch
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
