import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Linkedin, Youtube, Instagram, Send } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact GPSN Vishal — Kanpur Digital Agency" },
      { name: "description", content: "Get in touch with GPSN Vishal. Phone, email, address and direct WhatsApp. Based in Govind Nagar, CTI, Kanpur, Uttar Pradesh." },
      { property: "og:title", content: "Contact GPSN Vishal" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hi, I'm ${data.get("name")} (${data.get("email")}).%0A%0A${data.get("message")}`;
    window.open(`https://wa.me/${SITE.phoneRaw}?text=${text}`, "_blank");
    setSent(true);
  };
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-primary">Contact</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">Let's <span className="text-gradient">build something</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Tell us about your project, course interest or just say hi. We reply within an hour.</p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-surface p-8">
          <h2 className="font-display text-2xl font-semibold">Reach us directly</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-primary" /><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-primary" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-primary" /><span>{SITE.address}</span></li>
          </ul>
          <div className="mt-8">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Follow</p>
            <div className="mt-3 flex gap-3">
              <a aria-label="LinkedIn" href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground"><Linkedin className="h-4 w-4" /></a>
              <a aria-label="YouTube" href={SITE.socials.youtube} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground"><Youtube className="h-4 w-4" /></a>
              <a aria-label="Instagram" href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Govind+Nagar+CTI+Kanpur&output=embed"
              className="h-56 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-surface p-8">
          <h2 className="font-display text-2xl font-semibold">Send a message</h2>
          <div className="mt-6 space-y-4">
            <input required name="name" placeholder="Your name" className="w-full rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <input required type="email" name="email" placeholder="Email address" className="w-full rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <input name="phone" placeholder="Phone (optional)" className="w-full rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <textarea required name="message" rows={5} placeholder="Tell us about your project…" className="w-full rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
              {sent ? "Opening WhatsApp…" : "Send via WhatsApp"} <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
