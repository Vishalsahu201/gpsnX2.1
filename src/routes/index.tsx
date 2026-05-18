import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Code, Smartphone, Search, Palette, Video, Megaphone, Sparkles, Star, CheckCircle2 } from "lucide-react";
import vishalImg from "@/assets/gpsn-vishal.jpg";
import { Marquee } from "@/components/site/Marquee";
import { SITE } from "@/lib/site";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GPSN Vishal — Digital Agency & Startup Learning Platform | Kanpur" },
      { name: "description", content: "Full-service digital agency in Kanpur: web & app development, SEO, branding, ads, video editing — plus startup, mindset, networking & digital marketing courses." },
      { property: "og:title", content: "GPSN Vishal — Build. Launch. Grow." },
      { property: "og:description", content: "Web, App, SEO, Branding, Ads + Startup & Skill courses." },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Code, title: "Web Development", desc: "Business, e-commerce, portfolio & landing pages." },
  { icon: Smartphone, title: "App Development", desc: "iOS & Android apps with payments, chat, push." },
  { icon: Search, title: "SEO & Local SEO", desc: "Rank higher, get organic leads every month." },
  { icon: Palette, title: "Branding & Design", desc: "Logos, identity kits, social creatives." },
  { icon: Video, title: "Video Editing", desc: "Reels, ads, YouTube, motion graphics." },
  { icon: Megaphone, title: "Performance Ads", desc: "Meta & Google ads that actually convert." },
];

const stats = [
  { k: "120+", v: "Projects shipped" },
  { k: "60+", v: "Happy clients" },
  { k: "10+", v: "Courses live" },
  { k: "4.9★", v: "Average rating" },
];

const testimonials = [
  { name: "Aarav Mehta", role: "Salon Owner", text: "Our bookings doubled in 2 months after the new website + Google ads. Worth every rupee." },
  { name: "Sneha Verma", role: "Coaching Founder", text: "The mindset and startup course changed how I run my business. GPSN team genuinely cares." },
  { name: "Rohit Singh", role: "Restaurant", text: "Beautiful website, fast delivery, and the WhatsApp bot brings orders daily." },
];

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Digital Agency × Learning Platform
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="mt-5 font-display text-5xl font-bold leading-[1.05] md:text-7xl"
              >
                Build. Launch. <span className="text-gradient">Grow.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="mt-5 max-w-xl text-lg text-muted-foreground"
              >
                {SITE.name} is a full-service digital agency from Kanpur, India — and a learning platform helping founders, creators and local businesses win online.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
                  Start a project <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold hover:bg-secondary">
                  Explore courses
                </Link>
              </motion.div>
              <div className="mt-10 grid grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.v}>
                    <div className="font-display text-2xl font-bold text-primary md:text-3xl">{s.k}</div>
                    <div className="text-xs text-muted-foreground">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
              className="relative mx-auto"
            >
              <div className="absolute -inset-6 -z-10 rounded-full bg-primary/30 blur-3xl" />
              <div className="relative">
                <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-primary glow-ring md:h-96 md:w-96">
                  <img src={vishalImg} alt="GPSN Vishal — Founder" loading="eager" className="h-full w-full object-cover" />
                </div>
                <motion.div
                  animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-full border border-dashed border-primary/40"
                />
                <motion.div
                  animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-10 rounded-full border border-dashed border-accent/30"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-card px-4 py-2 text-xs shadow-card">
                  <span className="font-semibold">Vishal</span> · Founder, GPSN
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee items={["Web Development", "Mobile Apps", "SEO", "Branding", "Performance Ads", "Startup Course", "Mindset Mastery", "Public Speaking"]} />

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">What we do</p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">Services that drive growth</h2>
          </div>
          <Link to="/services" className="text-sm text-primary hover:underline">View all services →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-6 transition hover:border-primary"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><s.icon className="h-6 w-6" /></div>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <ArrowRight className="absolute right-5 top-5 h-5 w-5 -translate-y-1 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* COURSES TEASER */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 rounded-3xl border border-border bg-gradient-to-br from-surface to-card p-8 md:grid-cols-2 md:p-14">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">Learning Platform</p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">Learn. Build. Connect. Grow.</h2>
            <p className="mt-4 text-muted-foreground">A platform where founders, creators and students learn startup skills, mindset, networking and digital crafts — and connect with mentors.</p>
            <Link to="/courses" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Browse all courses <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="space-y-3">
            {["Startup & Entrepreneurship","Mindset & Discipline","Networking Mastery","Communication Skills","Public Speaking","Digital Marketing"].map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-2xl bg-card/50 p-4">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-xs uppercase tracking-widest text-primary">Testimonials</p>
        <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">Loved by founders & creators</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-3xl border border-border bg-surface p-6">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">"{t.text}"</p>
              <div className="mt-5">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr,1.1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/20 via-surface to-accent/10 p-10 md:p-12">
            <h2 className="font-display text-4xl font-bold md:text-5xl">Ready to grow online?</h2>
            <p className="mt-4 max-w-md text-muted-foreground">Free 30-min consult + custom growth plan. We'll audit your SEO, ads & website and share a step-by-step action plan to rank #1 and generate more leads.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">Book free consult</Link>
              <a href={`https://wa.me/${SITE.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold">Chat on WhatsApp</a>
            </div>
          </div>
          <LeadForm source="Home — CTA" />
        </div>
      </section>
    </div>
  );
}
