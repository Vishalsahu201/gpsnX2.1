import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import vishalImg from "@/assets/gpsn-vishal.jpg";
import { Award, Target, Heart, Rocket } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GPSN Vishal — Founder, Agency & Mentor" },
      { name: "description", content: "Meet GPSN Vishal — founder of a Kanpur-based digital agency and learning platform helping founders and local businesses grow online." },
      { property: "og:title", content: "About GPSN Vishal" },
      { property: "og:description", content: "Founder, builder, mentor — based in Kanpur, India." },
    ],
  }),
  component: About,
});

const values = [
  { icon: Target, title: "Outcome-first", desc: "We measure success in your revenue, not vanity metrics." },
  { icon: Heart, title: "Founder-friendly", desc: "Honest pricing, transparent process, no jargon." },
  { icon: Rocket, title: "Speed", desc: "Most websites ship in 7–14 days. We move fast." },
  { icon: Award, title: "Quality", desc: "Pixel-perfect builds, clean code, lasting results." },
];

function About() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative mx-auto">
          <div className="absolute -inset-6 -z-10 rounded-full bg-accent/20 blur-3xl" />
          <div className="h-80 w-80 overflow-hidden rounded-full border-4 border-primary glow-ring md:h-[28rem] md:w-[28rem]">
            <img src={vishalImg} alt="GPSN Vishal" className="h-full w-full object-cover" />
          </div>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute -inset-4 rounded-full border border-dashed border-primary/40" />
        </motion.div>
        <div>
          <p className="text-xs uppercase tracking-widest text-primary">About</p>
          <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Hi, I'm <span className="text-gradient">Vishal</span></h1>
          <p className="mt-5 text-lg text-muted-foreground">Founder of {SITE.name}. I'm a builder, marketer and mentor based in Kanpur, India. For the past few years I've been helping local businesses, coaching centers, salons, restaurants and startups go digital — building websites, apps and brands that actually move the needle.</p>
          <p className="mt-3 text-muted-foreground">Beyond the agency, I run a learning platform where I share the exact playbooks I use — startup, mindset, networking, communication, public speaking and digital skills — so the next generation of founders doesn't have to guess.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/contact" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Work with me</Link>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold">LinkedIn →</a>
          </div>
        </div>
      </div>

      <div className="mt-24 grid gap-5 md:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="rounded-3xl border border-border bg-surface p-6">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><v.icon className="h-6 w-6" /></div>
            <h3 className="mt-4 font-display text-lg font-semibold">{v.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
