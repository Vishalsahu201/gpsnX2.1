import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/LeadForm";
import { Calendar, Hash } from "lucide-react";

export const Route = createFileRoute("/seo-calendar")({
  head: () => ({
    meta: [
      { title: "30-Day SEO Content Calendar for Kanpur Local Businesses | GPSN Vishal" },
      { name: "description", content: "A free 30-day SEO content calendar with blog topics and target keywords for Kanpur local businesses — ranked by search intent and difficulty." },
      { property: "og:title", content: "30-Day SEO Content Calendar — Kanpur Local Businesses" },
      { property: "og:description", content: "Daily blog topics + target keywords to rank your Kanpur business on Google in 30 days." },
    ],
  }),
  component: Calendar30,
});

const calendar = [
  { d: 1, topic: "Top 10 Digital Marketing Agencies in Kanpur (2026)", kw: "digital marketing agency Kanpur" },
  { d: 2, topic: "Local SEO Guide for Kanpur Small Businesses", kw: "local SEO Kanpur" },
  { d: 3, topic: "How to Rank #1 on Google Maps in Govind Nagar", kw: "Google Maps SEO Kanpur" },
  { d: 4, topic: "Best Web Development Company in Kanpur — Pricing Guide", kw: "web development Kanpur price" },
  { d: 5, topic: "Affordable SEO Packages in Kanpur (₹5k–₹50k)", kw: "SEO packages Kanpur" },
  { d: 6, topic: "Google Ads vs SEO for Kanpur Businesses — Which Wins?", kw: "Google Ads Kanpur" },
  { d: 7, topic: "How Coaching Institutes in Kanpur Get Students from Google", kw: "SEO for coaching institutes Kanpur" },
  { d: 8, topic: "Instagram Marketing for Kanpur Salons & Boutiques", kw: "Instagram marketing Kanpur" },
  { d: 9, topic: "Best Logo Designers in Kanpur (Portfolio Showcase)", kw: "logo design Kanpur" },
  { d: 10, topic: "App Development Cost in Kanpur — Full Breakdown", kw: "app development cost Kanpur" },
  { d: 11, topic: "Top 7 SEO Mistakes Kanpur Businesses Make", kw: "SEO mistakes" },
  { d: 12, topic: "How to Get 100 Google Reviews for Your Kanpur Shop", kw: "Google reviews Kanpur" },
  { d: 13, topic: "Meta Ads Tutorial for Kanpur Restaurants", kw: "Meta Ads restaurants Kanpur" },
  { d: 14, topic: "Best Video Editors in Kanpur for Reels & YouTube", kw: "video editor Kanpur" },
  { d: 15, topic: "Free SEO Audit Checklist for Kanpur Websites", kw: "SEO audit Kanpur" },
  { d: 16, topic: "How Real Estate Builders in Kanpur Generate Leads Online", kw: "real estate marketing Kanpur" },
  { d: 17, topic: "WhatsApp Marketing Strategy for Kanpur Businesses", kw: "WhatsApp marketing Kanpur" },
  { d: 18, topic: "On-Page SEO Checklist (2026 Edition)", kw: "on-page SEO checklist" },
  { d: 19, topic: "Off-Page SEO & Backlink Strategy for Indian Sites", kw: "backlink strategy India" },
  { d: 20, topic: "Branding for Kanpur Startups — Step by Step", kw: "branding Kanpur" },
  { d: 21, topic: "How Kanpur Doctors Can Rank #1 on Google", kw: "SEO for doctors Kanpur" },
  { d: 22, topic: "Best Social Media Marketing Agency in Kanpur", kw: "social media agency Kanpur" },
  { d: 23, topic: "Lead Generation for B2B Companies in Kanpur", kw: "B2B lead generation Kanpur" },
  { d: 24, topic: "How to Start a Digital Marketing Career in Kanpur", kw: "digital marketing course Kanpur" },
  { d: 25, topic: "Conversion Rate Optimization (CRO) — 2026 Playbook", kw: "CRO India" },
  { d: 26, topic: "Technical SEO for Indian E-commerce Sites", kw: "technical SEO India" },
  { d: 27, topic: "Top YouTube SEO Tips for Kanpur Creators", kw: "YouTube SEO Kanpur" },
  { d: 28, topic: "Schema Markup Guide for Local Businesses", kw: "schema markup local business" },
  { d: 29, topic: "Google Business Profile Optimization Checklist", kw: "Google Business Profile optimization" },
  { d: 30, topic: "30-Day SEO Roadmap to Rank in Kanpur (Recap)", kw: "SEO roadmap Kanpur" },
];

function Calendar30() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-xs uppercase tracking-widest text-primary">SEO Resources</p>
      <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">30-Day SEO Content Calendar</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">A daily blog publishing plan with target keywords for Kanpur local businesses. Use it to outrank competitors in 30 days.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr,1fr]">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Blog Topic</th>
                <th className="px-4 py-3">Target Keyword</th>
              </tr>
            </thead>
            <tbody>
              {calendar.map((row) => (
                <tr key={row.d} className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-primary"><Calendar className="mr-1 inline h-3 w-3" />{row.d}</td>
                  <td className="px-4 py-3">{row.topic}</td>
                  <td className="px-4 py-3 text-muted-foreground"><Hash className="mr-1 inline h-3 w-3" />{row.kw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <LeadForm
            source="SEO Calendar Page"
            heading="Want us to write all 30 blogs for you?"
            subheading="We'll research, write & publish 30 SEO-optimized blogs ranked for Kanpur keywords. Get a quote in 1 hour on WhatsApp."
          />
        </div>
      </div>
    </div>
  );
}