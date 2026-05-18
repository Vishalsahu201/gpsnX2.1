import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { CITIES, cityBySlug, type CityData } from "@/lib/cities";
import { LeadForm } from "@/components/site/LeadForm";
import { CheckCircle2, MapPin, Star } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/locations/$city")({
  loader: ({ params }): { city: CityData } => {
    const c = cityBySlug(params.city);
    if (!c) throw notFound();
    return { city: c };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.city;
    if (!c) return {};
    const title = `${c.hero} | GPSN Vishal`;
    const desc = `${c.intro.slice(0, 155)}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: `SEO ${c.name}, digital marketing ${c.name}, web development ${c.name}, Google Ads ${c.name}, Meta Ads ${c.name}, local SEO ${c.name}, best SEO agency ${c.name}, GPSN Vishal ${c.name}` },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: c.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Digital Marketing & SEO",
            provider: { "@type": "Organization", name: "GPSN Vishal", url: "https://gpsnvishal.com" },
            areaServed: { "@type": "City", name: c.name },
            name: c.hero,
            description: c.intro,
          }),
        },
      ],
    };
  },
  component: CityPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">City not found</h1>
      <Link to="/locations" className="mt-4 inline-block text-primary">See all cities →</Link>
    </div>
  ),
});

function CityPage() {
  const { city } = Route.useLoaderData() as { city: CityData };
  const others = CITIES.filter((x) => x.slug !== city.slug);
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-xs uppercase tracking-widest text-primary">{city.region} • Local SEO</p>
      <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">{city.hero}</h1>
      <p className="mt-5 max-w-3xl text-muted-foreground">{city.intro}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr,1fr]">
        <div className="space-y-8">
          <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold">SEO services we offer in {city.name}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                `Local SEO & Google Maps for ${city.name}`,
                `On-page & Technical SEO`,
                `Content marketing & blog SEO`,
                `Backlink building (DA 30+ sites)`,
                `Google Ads & Meta Ads for ${city.name}`,
                `Conversion rate optimization`,
                `WhatsApp lead automation`,
                `Monthly ranking & traffic reports`,
              ].map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold">Areas we serve in {city.name}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {city.areas.map((a) => (
                <span key={a} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs">
                  <MapPin className="h-3 w-3" /> {a}
                </span>
              ))}
            </div>
            <h3 className="mt-6 font-display text-lg font-semibold">Industries we grow in {city.name}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {city.industries.map((i) => (
                <span key={i} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{i}</span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold">FAQs — SEO in {city.name}</h2>
            <div className="mt-5 space-y-4">
              {city.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-border bg-background p-4">
                  <summary className="cursor-pointer text-sm font-semibold">{f.q}</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <LeadForm
            source={`City Page — ${city.name}`}
            heading={`Free SEO audit for your ${city.name} business`}
            subheading={`Get a custom Google ranking + lead generation plan for ${city.name} within 1 hour on WhatsApp.`}
          />
          <div className="rounded-3xl border border-border bg-surface p-6">
            <p className="flex items-center gap-2 text-sm font-semibold"><Star className="h-4 w-4 fill-primary text-primary" /> 4.9/5 from 120+ clients</p>
            <p className="mt-3 text-xs text-muted-foreground">Call: <a className="text-primary" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></p>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Other cities</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link to="/locations/$city" params={{ city: c.slug }} className="text-primary hover:underline">
                    SEO in {c.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}