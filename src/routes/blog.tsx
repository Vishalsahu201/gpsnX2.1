import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — GPSN Vishal | Startup, SEO, Marketing & Mindset" },
      { name: "description", content: "Articles on startup, mindset, networking, SEO, web development, app development, branding and digital marketing." },
    ],
  }),
  component: Blog,
});

const posts = [
  { slug: "how-to-validate-startup-idea", title: "How to validate your startup idea in 7 days", date: "May 2026", excerpt: "A practical playbook to test demand before writing a line of code.", tag: "Startup" },
  { slug: "local-seo-india-2026", title: "Local SEO for Indian businesses in 2026", date: "Apr 2026", excerpt: "Win Google Maps in your city with these 9 levers.", tag: "SEO" },
  { slug: "mindset-of-builders", title: "The mindset of consistent builders", date: "Apr 2026", excerpt: "Discipline > motivation. Here's the daily system that works.", tag: "Mindset" },
  { slug: "instagram-growth-2026", title: "Instagram growth for service businesses", date: "Mar 2026", excerpt: "Reels, hooks, and the content engine that brings DMs.", tag: "Marketing" },
  { slug: "first-100-clients", title: "How we got our first 100 agency clients", date: "Mar 2026", excerpt: "Outreach scripts, positioning and pricing that converted.", tag: "Agency" },
  { slug: "public-speaking-fear", title: "Killing stage fear — a 30-day plan", date: "Feb 2026", excerpt: "From shaking voice to confident speaker.", tag: "Public Speaking" },
];

function Blog() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div>
        <p className="text-xs uppercase tracking-widest text-primary">Blog</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Ideas, playbooks & growth notes</h1>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.slug} className="group rounded-3xl border border-border bg-surface p-6 transition hover:border-primary">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{p.tag}</span>
            <h2 className="mt-4 font-display text-xl font-semibold leading-tight">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
              <span>{p.date}</span>
              <Link to="/contact" className="text-primary hover:underline">Read →</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
