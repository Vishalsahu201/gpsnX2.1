import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, Network, Trophy, Heart } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community & Mentorship — GPSN Vishal" },
      { name: "description", content: "Join a private community of founders, creators and learners. Get mentorship, networking events and accountability." },
    ],
  }),
  component: Community,
});

function Community() {
  const features = [
    { icon: Users, t: "Private community", d: "Network with founders, creators and digital professionals." },
    { icon: Network, t: "Weekly meetups", d: "Live events, AMAs, networking circles and accountability." },
    { icon: Trophy, t: "Mentorship", d: "1-to-1 sessions with Vishal and senior mentors." },
    { icon: Heart, t: "Lifetime access", d: "One-time fee. Stay forever. Grow forever." },
  ];
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-primary">Community</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Where founders <span className="text-gradient">grow together</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">A no-fluff community for serious builders. Networking, mentorship and accountability under one roof.</p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Request to join</Link>
      </div>
      <div className="mt-16 grid gap-5 md:grid-cols-4">
        {features.map((f) => (
          <div key={f.t} className="rounded-3xl border border-border bg-surface p-6">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><f.icon className="h-6 w-6" /></div>
            <h3 className="mt-4 font-display text-lg font-semibold">{f.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
