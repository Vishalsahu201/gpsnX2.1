import { createFileRoute, Link } from "@tanstack/react-router";
import { CITIES } from "@/lib/cities";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "SEO & Digital Marketing in Your City | GPSN Vishal" },
      { name: "description", content: "Local SEO and digital marketing services in Kanpur, Lucknow, Delhi NCR, Mumbai, Bangalore, Varanasi & Prayagraj. Pick your city for a tailored growth plan." },
      { property: "og:title", content: "City-wise SEO & Digital Marketing — GPSN Vishal" },
    ],
  }),
  component: LocationsIndex,
});

function LocationsIndex() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-xs uppercase tracking-widest text-primary">Locations</p>
      <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">SEO & marketing in your city</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">Pick your city for a localized SEO, ads and lead generation plan tailored to your market.</p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CITIES.map((c) => (
          <Link
            key={c.slug}
            to="/locations/$city"
            params={{ city: c.slug }}
            className="group rounded-3xl border border-border bg-surface p-6 transition hover:border-primary"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> {c.region}</div>
            <h2 className="mt-3 font-display text-xl font-semibold">{c.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{c.intro}</p>
            <span className="mt-4 inline-block text-sm text-primary">Explore SEO in {c.name} →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}