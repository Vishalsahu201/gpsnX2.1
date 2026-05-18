import { createFileRoute, Link } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/seo")({
  head: () => ({
    meta: [
      { title: "SEO Services Kanpur — Website, App, Graphic, Video, Digital Marketing SEO | GPSN Vishal" },
      { name: "description", content: "Best SEO agency in Kanpur for website development, app development, graphic design, video editing, digital marketing, social media, GMB & local SEO. 200+ ranking keywords, blog SEO, backlinks & lead generation. Free audit on WhatsApp." },
      { name: "keywords", content: "SEO services Kanpur, best SEO company India, website development SEO, app development SEO, graphic design SEO, video editing SEO, digital marketing SEO, social media SEO, blog SEO, Google My Business SEO, local SEO Kanpur, ecommerce SEO, YouTube SEO, Instagram SEO, Pinterest SEO, LinkedIn SEO, Facebook ads, backlink strategy, competitor analysis, content silo, high converting CTA, Android app SEO, logo design SEO, branding SEO, video marketing SEO, GPSN Vishal" },
      { property: "og:title", content: "Complete SEO Services — Web, App, Design, Video, Digital Marketing | GPSN Vishal" },
      { property: "og:description", content: "End-to-end SEO for every service: web dev, app dev, graphic design, video editing, digital marketing, social, GMB, blogs and backlinks." },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Search Engine Optimization",
          provider: { "@type": "Organization", name: "GPSN Vishal", url: "https://gpsnvishal.com" },
          areaServed: ["Kanpur", "Lucknow", "Delhi NCR", "Mumbai", "Bangalore", "India"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "SEO Service Categories",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "App Development SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic Design SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Video Editing & YouTube SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Blog & Content SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google My Business / Local SEO" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Advanced SEO — Backlinks, Silos, CRO" } },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What does GPSN Vishal's SEO service include?", acceptedAnswer: { "@type": "Answer", text: "Keyword research, on-page SEO, technical SEO, local SEO, GMB optimization, content marketing, backlinks, competitor analysis, schema markup, conversion optimization and monthly ranking reports." } },
            { "@type": "Question", name: "Do you offer SEO for app development companies?", acceptedAnswer: { "@type": "Answer", text: "Yes — Android & iOS app development SEO including ASO (App Store Optimization), landing page SEO, keyword targeting and review-based ranking strategies." } },
            { "@type": "Question", name: "Can you rank my YouTube and Instagram?", acceptedAnswer: { "@type": "Answer", text: "Yes. We do YouTube SEO (title, tags, thumbnail, description, chapters), Instagram SEO captions, Pinterest SEO and LinkedIn growth content." } },
            { "@type": "Question", name: "How fast will I rank on Google?", acceptedAnswer: { "@type": "Answer", text: "Local SEO results typically appear in 4–8 weeks. Competitive national keywords take 3–6 months with consistent SEO." } },
            { "@type": "Question", name: "Do you build backlinks?", acceptedAnswer: { "@type": "Answer", text: "Yes — guest posts, business directories, local citations, PR mentions, blog outreach and tiered link building from DA 30+ sites." } },
          ],
        }),
      },
    ],
  }),
  component: SEOHub,
});

const sections = [
  {
    id: "website",
    title: "Website Development SEO",
    intro: "Rank your website on Google's first page with technical SEO, on-page SEO and conversion-focused content.",
    keywords: ["website development company India", "best web design Kanpur", "ecommerce website development", "WordPress website Kanpur", "Shopify developer India", "responsive website design", "business website development", "custom website company"],
    services: [
      "SEO-friendly homepage content for web development companies",
      "High-ranking keywords for website development services",
      "Local SEO content for web design services in Kanpur",
      "Service page content for e-commerce website development",
      "Blog ideas about business website importance",
      "Schema markup, sitemap, robots.txt and Core Web Vitals tuning",
    ],
  },
  {
    id: "app",
    title: "App Development SEO",
    intro: "ASO + SEO combo for Android & iOS apps and your developer agency.",
    keywords: ["mobile app development company", "Android app developer Kanpur", "iOS app development India", "app development cost", "react native developer", "flutter app development", "app development agency", "best app maker India"],
    services: [
      "SEO content for mobile app development services",
      "Keywords for Android app development company",
      "App development landing page content",
      "Blogs on why businesses need mobile apps",
      "App development FAQs for SEO rich results",
      "Play Store & App Store optimization (ASO)",
    ],
  },
  {
    id: "graphic",
    title: "Graphic Design SEO",
    intro: "Get found by clients searching for logos, branding and creative design.",
    keywords: ["graphic design Kanpur", "logo design India", "branding agency", "social media designer", "poster design service", "brochure design", "packaging design", "illustration services"],
    services: [
      "SEO-friendly graphic design service page",
      "Local-ranking graphic design keywords",
      "Blog on branding through graphic design",
      "SEO content for logo design services",
      "Social media graphic design captions with keywords",
      "Behance & Dribbble profile SEO",
    ],
  },
  {
    id: "video",
    title: "Video Editing & YouTube SEO",
    intro: "Rank your videos on YouTube and Google Video search.",
    keywords: ["video editing services", "YouTube SEO India", "professional video editor Kanpur", "promotional video maker", "explainer video service", "reel editing", "wedding video editor", "corporate video production"],
    services: [
      "SEO content for professional video editing services",
      "YouTube SEO titles for business videos",
      "Blog on video marketing for brands",
      "Video editing service keywords",
      "SEO descriptions for promotional video editing",
      "Thumbnail CTR optimization & end-screen strategy",
    ],
  },
  {
    id: "digital",
    title: "Digital Marketing SEO",
    intro: "Full-funnel digital marketing with SEO at the core.",
    keywords: ["digital marketing agency Kanpur", "performance marketing India", "Google Ads agency", "Meta Ads expert", "PPC management", "marketing automation", "lead generation agency", "growth marketing"],
    services: [
      "Complete SEO strategy for digital marketing agency",
      "High-converting SEO service page for marketing",
      "Google ranking keywords for digital marketing",
      "Local SEO content for digital marketing services",
      "Blog ideas for online business growth",
      "Funnel analytics with GA4 + Meta Pixel",
    ],
  },
  {
    id: "social",
    title: "Social Media SEO",
    intro: "Captions, hashtags and content engineered for discovery.",
    keywords: ["Instagram growth India", "Pinterest SEO", "LinkedIn marketing", "Facebook ads Kanpur", "Twitter X marketing", "social media manager", "viral content strategy", "reels SEO"],
    services: [
      "Instagram SEO captions for web services",
      "Pinterest SEO titles for website services",
      "Facebook ad copy for digital services",
      "LinkedIn content for business growth",
      "Viral social media marketing captions",
      "Hashtag research & posting calendar",
    ],
  },
  {
    id: "blog",
    title: "Blog & Content SEO",
    intro: "Topical authority with content silos and internal linking.",
    keywords: ["business blog SEO", "startup blog topics", "SEO copywriting", "long-form content", "topical authority", "content silo strategy", "blog writing services", "evergreen content"],
    services: [
      "SEO blog on why every business needs a website",
      "Blog about SEO benefits for startups",
      "Article on app development trends 2026",
      "Blog on graphic design importance in branding",
      "SEO article on video marketing strategies",
      "Pillar pages + cluster posts + internal linking map",
    ],
  },
  {
    id: "gmb",
    title: "Google My Business & Local SEO",
    intro: "Dominate the Google 3-pack and Maps in your city.",
    keywords: ["Google My Business Kanpur", "GMB optimization", "local SEO India", "near me ranking", "Google Maps SEO", "local business listing", "citations India", "review management"],
    services: [
      "Google Business profile description for GPSN Vishal",
      "Customer review reply templates",
      "Local SEO posts for Google Business",
      "Location-based SEO content",
      "GMB keywords for digital services",
      "NAP citations across 50+ Indian directories",
    ],
  },
  {
    id: "advanced",
    title: "Advanced SEO — Backlinks, Silos & CRO",
    intro: "The compounding layer that turns traffic into revenue.",
    keywords: ["backlink building India", "guest posting service", "competitor analysis", "low competition keywords", "content silo", "SEO audit Kanpur", "CRO services", "high converting CTA"],
    services: [
      "Competitor analysis for web development market",
      "Low competition SEO keywords for digital agency",
      "Backlink strategy for service website",
      "Complete SEO content silo structure",
      "High-converting CTA for service pages",
      "A/B testing & funnel CRO",
    ],
  },
] as const;

const useCases = [
  "Blog writing", "Service page SEO", "Google ranking", "Pinterest traffic",
  "Instagram growth", "Local SEO", "Lead generation", "YouTube SEO",
  "GMB ranking", "Backlink building", "Competitor research", "CRO",
];

function SEOHub() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-primary">SEO Resources Hub</p>
        <h1 className="mt-3 font-display text-4xl font-bold md:text-6xl">
          200+ SEO Services for <span className="text-gradient">Web, App, Design, Video & Marketing</span>
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
          Everything you need to rank #1 on Google — from website development SEO and app
          development SEO to graphic design, video editing, digital marketing, social media,
          blog SEO, Google My Business and advanced backlink strategies.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs hover:border-primary">
            {s.title}
          </a>
        ))}
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="rounded-3xl border border-border bg-surface p-6 md:p-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold md:text-3xl">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.intro}</p>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">Target keywords</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.keywords.map((k) => (
                  <span key={k} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{k}</span>
                ))}
              </div>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">What we deliver</h3>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
                {s.services.map((it) => (
                  <li key={it} className="rounded-xl border border-border bg-background/40 p-3">✓ {it}</li>
                ))}
              </ul>

              <Link to="/contact" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                Get a free {s.title} audit →
              </Link>
            </section>
          ))}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <LeadForm source="SEO Hub" heading="Free SEO audit in 60 minutes" subheading="Tell us your business — we'll deliver keywords, competitor gaps and a 30-day SEO roadmap on WhatsApp." />
          <div className="rounded-3xl border border-border bg-surface p-6">
            <h3 className="font-display text-lg font-semibold">Best use cases</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {useCases.map((u) => (
                <span key={u} className="rounded-full border border-border px-3 py-1 text-xs">{u}</span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6">
            <h3 className="font-display text-lg font-semibold">Why GPSN Vishal SEO?</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>✓ 500+ keywords ranked across India</li>
              <li>✓ White-hat backlinks from DA 30+ sites</li>
              <li>✓ Transparent monthly reports</li>
              <li>✓ Local + national + ecommerce SEO</li>
              <li>✓ Hindi + English content team</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}