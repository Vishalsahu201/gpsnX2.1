import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Code, Smartphone, Search, Palette, Video, Megaphone, PenTool, Bot, Share2, Award, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Web, App, SEO, Branding, Ads | GPSN Vishal" },
      { name: "description", content: "End-to-end digital services: website development, mobile apps, SEO, branding, video editing, paid ads, social media management, content & automation." },
      { property: "og:title", content: "Full-service Digital Agency Services" },
      { property: "og:description", content: "Web, App, SEO, Ads, Branding, Video & Automation." },
    ],
  }),
  component: Services,
});

const all = [
  {
    icon: Code, title: "Website Development",
    items: ["Business websites","Portfolio","E-commerce","Landing pages","Booking sites","School/Coaching","Restaurant","Salon","Real Estate","Blog websites"],
    price: "Basic ₹5k–15k · Standard ₹15k–40k · Premium ₹40k+",
  },
  {
    icon: Smartphone, title: "Mobile App Development",
    items: ["Salon booking","E-commerce apps","Education apps","Food delivery","Booking apps","Business apps"],
    price: "₹20k – ₹3L+",
  },
  {
    icon: Search, title: "SEO Services",
    items: ["Keyword research","On-page SEO","Off-page SEO","Technical SEO","Local SEO","Google Business Profile"],
    price: "₹5k – ₹50k / month",
  },
  {
    icon: Palette, title: "Graphic Design",
    items: ["Logo design","Banners & posters","Social posts","Business cards","Packaging","Brand identity kit"],
    price: "Package based",
  },
  {
    icon: Video, title: "Video Editing",
    items: ["Instagram Reels","YouTube editing","Ad videos","Promo videos","Motion graphics","Short-form content"],
    price: "Per video / monthly",
  },
  {
    icon: Share2, title: "Social Media Management",
    items: ["Daily posting","Caption writing","Content strategy","Engagement","Growth planning"],
    price: "Monthly retainer",
  },
  {
    icon: Megaphone, title: "Performance Ads",
    items: ["Meta Ads","Google Ads","Lead generation","Sales campaigns","Retargeting","Conversion optimization"],
    price: "Setup + monthly",
  },
  {
    icon: Award, title: "Branding",
    items: ["Brand strategy","Identity","Positioning","Messaging","Brand guidelines"],
    price: "Project based",
  },
  {
    icon: PenTool, title: "Content Writing",
    items: ["Website content","Blogs","SEO articles","Product descriptions","Ad copies"],
    price: "Per piece / monthly",
  },
  {
    icon: Bot, title: "Automation",
    items: ["WhatsApp automation","Email automation","CRM setup","Lead automation"],
    price: "Project based",
  },
];

const packages = [
  { name: "Starter", price: "₹15,000+", items: ["Website","Logo","Basic SEO"], cta: "Best for small businesses" },
  { name: "Growth", price: "₹35,000+", items: ["Website","SEO","Social media","Graphics"], cta: "Best for scaling brands", featured: true },
  { name: "Premium", price: "₹1,00,000+", items: ["Website","Mobile app","SEO","Ads","Branding","Video editing"], cta: "Full agency partnership" },
];

function Services() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-primary">Services</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Everything you need to <span className="text-gradient">grow online</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">A full-service agency built for founders, local businesses and creators. Pick a service or grab a complete package.</p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {all.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="rounded-3xl border border-border bg-surface p-6">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><s.icon className="h-6 w-6" /></div>
            <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {s.items.map((it) => <li key={it} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-primary" />{it}</li>)}
            </ul>
            <p className="mt-4 text-xs text-primary">{s.price}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <h2 className="font-display text-4xl font-bold md:text-5xl">Agency packages</h2>
        <p className="mt-3 text-muted-foreground">Bundle our services and save.</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {packages.map((p) => (
          <div key={p.name} className={`relative rounded-3xl border p-8 ${p.featured ? "border-primary bg-primary/5 shadow-glow" : "border-border bg-surface"}`}>
            {p.featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Most popular</span>}
            <h3 className="font-display text-2xl font-bold">{p.name}</h3>
            <div className="mt-2 font-display text-4xl font-bold text-primary">{p.price}</div>
            <p className="mt-1 text-xs text-muted-foreground">{p.cta}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {p.items.map((it) => <li key={it} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{it}</li>)}
            </ul>
            <Link to="/contact" className="mt-8 block rounded-full bg-primary py-3 text-center text-sm font-semibold text-primary-foreground">Get started</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
