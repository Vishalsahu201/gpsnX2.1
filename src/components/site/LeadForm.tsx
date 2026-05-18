import { useState } from "react";
import { Send, MessageCircle, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

type Props = {
  source?: string;
  heading?: string;
  subheading?: string;
  className?: string;
};

export function LeadForm({
  source = "Website",
  heading = "Get a free SEO & growth audit",
  subheading = "Tell us about your business — we'll send a custom growth plan within 1 hour on WhatsApp.",
  className = "",
}: Props) {
  const [sent, setSent] = useState(false);

  const track = (channel: "whatsapp" | "email", data: Record<string, FormDataEntryValue | null>) => {
    try {
      // dataLayer push for GTM/GA4
      // @ts-expect-error dataLayer is window-global
      window.dataLayer = window.dataLayer || [];
      // @ts-expect-error
      window.dataLayer.push({
        event: "generate_lead",
        lead_source: source,
        lead_channel: channel,
        service: data.service,
        city: data.city,
      });
      // gtag fallback
      // @ts-expect-error
      if (typeof window.gtag === "function") {
        // @ts-expect-error
        window.gtag("event", "generate_lead", {
          source,
          channel,
          service: data.service,
          city: data.city,
        });
      }
      // fbq fallback
      // @ts-expect-error
      if (typeof window.fbq === "function") {
        // @ts-expect-error
        window.fbq("track", "Lead", { source, channel });
      }
    } catch {
      // ignore
    }
  };

  const buildText = (d: Record<string, FormDataEntryValue | null>) =>
    `Hi GPSN Vishal! I want to grow my business.%0A%0A` +
    `👤 Name: ${d.name}%0A` +
    `📞 Phone: ${d.phone}%0A` +
    `✉️ Email: ${d.email}%0A` +
    `🏙️ City: ${d.city}%0A` +
    `🎯 Service: ${d.service}%0A` +
    `💰 Budget: ${d.budget}%0A` +
    `📝 Notes: ${d.message}%0A%0A` +
    `(Source: ${source})`;

  const handle = (channel: "whatsapp" | "email") => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const d: Record<string, FormDataEntryValue | null> = {};
    fd.forEach((v, k) => (d[k] = v));
    track(channel, d);
    if (channel === "whatsapp") {
      window.open(`https://wa.me/${SITE.phoneRaw}?text=${buildText(d)}`, "_blank");
    } else {
      const subject = encodeURIComponent(`New lead from ${source} — ${d.name}`);
      const body = decodeURIComponent(buildText(d).replace(/%0A/g, "\n"));
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };

  return (
    <div className={`rounded-3xl border border-border bg-surface p-6 md:p-8 ${className}`}>
      <h3 className="font-display text-2xl font-semibold">{heading}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{subheading}</p>
      <form onSubmit={handle("whatsapp")} className="mt-5 grid gap-3 sm:grid-cols-2">
        <input required name="name" placeholder="Full name" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
        <input required name="phone" type="tel" pattern="[0-9+ ]{8,15}" placeholder="WhatsApp number" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
        <input required type="email" name="email" placeholder="Email" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary sm:col-span-2" />
        <input required name="city" defaultValue="Kanpur" placeholder="City" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
        <select required name="service" defaultValue="SEO" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary">
          <option>SEO / Local SEO</option>
          <option>Web Development</option>
          <option>App Development</option>
          <option>Google Ads</option>
          <option>Meta / Instagram Ads</option>
          <option>Branding & Design</option>
          <option>Video Editing</option>
          <option>Course / Mentorship</option>
        </select>
        <select name="budget" defaultValue="₹10k–₹25k" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary sm:col-span-2">
          <option>Below ₹10k</option>
          <option>₹10k–₹25k</option>
          <option>₹25k–₹50k</option>
          <option>₹50k–₹1L</option>
          <option>₹1L+</option>
        </select>
        <textarea name="message" rows={3} placeholder="Tell us your goal (e.g. rank #1 in Kanpur for 'salon near me')" className="rounded-xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary sm:col-span-2" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow sm:col-span-2">
          <MessageCircle className="h-4 w-4" /> {sent ? "Opening WhatsApp…" : "Send on WhatsApp (Free Audit)"}
        </button>
        <button
          type="button"
          onClick={(ev) => {
            const form = (ev.currentTarget.closest("form")) as HTMLFormElement;
            handle("email")({ preventDefault: () => {}, currentTarget: form } as unknown as React.FormEvent<HTMLFormElement>);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary px-5 py-3 text-sm font-semibold sm:col-span-2"
        >
          <Mail className="h-4 w-4" /> Or send via Email
        </button>
        <p className="text-xs text-muted-foreground sm:col-span-2">
          <Send className="inline h-3 w-3" /> 100% free consultation • No spam • Reply within 1 hour
        </p>
      </form>
    </div>
  );
}