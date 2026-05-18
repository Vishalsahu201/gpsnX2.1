import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Rocket, Brain, Users, MessageSquare, Mic, Briefcase, Code, Smartphone, Search, Palette, Video, Megaphone } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Startup, Mindset, Networking & Digital Skills | GPSN Vishal" },
      { name: "description", content: "Online courses: startup, mindset, networking mastery, communication, public speaking, digital marketing, web & app development, SEO, design, video editing." },
      { property: "og:title", content: "Learn at GPSN Vishal" },
      { property: "og:description", content: "Courses for founders, creators and digital professionals." },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: [
          "Startup Course","Mindset Course","Networking Course","Communication Course","Public Speaking","Digital Marketing","Web Development","App Development","SEO Course","Graphic Design","Video Editing"
        ].map((n, i) => ({ "@type": "ListItem", position: i+1, name: n })),
      }),
    }],
  }),
  component: Courses,
});

const cats = [
  { icon: Rocket, title: "Startup & Entrepreneurship", price: "₹1,999", desc: "Idea validation, MVP, funding, pitch decks, scaling.", level: "Beginner → Advanced" },
  { icon: Brain, title: "Mindset Mastery", price: "₹999", desc: "Discipline, focus, confidence, decision making, consistency.", level: "All levels" },
  { icon: Users, title: "Networking Mastery", price: "₹1,499", desc: "Build founder, investor and LinkedIn networks that compound.", level: "Intermediate" },
  { icon: MessageSquare, title: "Communication Skills", price: "₹1,299", desc: "Effective speaking, sales conversation, negotiation.", level: "All levels" },
  { icon: Mic, title: "Public Speaking", price: "₹1,499", desc: "Stage fear, voice, body language, presentations.", level: "All levels" },
  { icon: Briefcase, title: "Business Skills", price: "₹1,999", desc: "Sales, marketing, branding, leadership & team building.", level: "Founders" },
  { icon: Code, title: "Web Development", price: "₹2,999", desc: "From HTML/CSS to React + deploy real client websites.", level: "Beginner" },
  { icon: Smartphone, title: "App Development", price: "₹3,499", desc: "Build cross-platform apps with React Native.", level: "Intermediate" },
  { icon: Search, title: "SEO Mastery", price: "₹1,999", desc: "Rank websites, get organic traffic, master local SEO.", level: "All levels" },
  { icon: Palette, title: "Graphic Design", price: "₹1,499", desc: "Logos, social posts, brand identity in Figma & Canva.", level: "Beginner" },
  { icon: Video, title: "Video Editing", price: "₹1,499", desc: "Reels, YouTube, ads — Premiere Pro & CapCut workflows.", level: "Beginner" },
  { icon: Megaphone, title: "Digital Marketing", price: "₹2,499", desc: "Meta + Google Ads, funnels, analytics, conversion.", level: "Intermediate" },
];

const faqs = [
  { q: "How are courses delivered?", a: "Lifetime access to recorded video lessons + monthly live mentorship sessions and a private community." },
  { q: "Will I get a certificate?", a: "Yes — every course includes a verifiable certificate on completion." },
  { q: "Can I get 1-to-1 mentorship?", a: "Yes, premium learners get direct mentorship calls with Vishal and the team." },
  { q: "Do you offer refunds?", a: "7-day no-questions-asked refund on all courses." },
];

function Courses() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-primary">Learning Platform</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Courses to <span className="text-gradient">level up</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">A curated library of courses on startup, mindset, soft skills and digital crafts — built by practitioners, not theorists.</p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cats.map((c, i) => (
          <motion.article key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="group rounded-3xl border border-border bg-surface p-6 transition hover:border-primary">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><c.icon className="h-6 w-6" /></div>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs">{c.level}</span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold">{c.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-primary">{c.price}</span>
              <Link to="/contact" className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Enroll →</Link>
            </div>
          </motion.article>
        ))}
      </div>

      <section className="mt-24">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-surface p-5">
              <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
