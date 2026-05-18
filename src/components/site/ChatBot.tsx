import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { SITE } from "@/lib/site";

type Msg = { role: "user" | "bot"; text: string };

const KB: { q: RegExp; a: string }[] = [
  { q: /price|cost|charge|kitna|kitne|fee/i, a: `Our pricing starts at ₹5k for a basic website and scales up to ₹3L+ for premium apps. SEO retainers from ₹5k–₹50k/month. Drop your need on WhatsApp ${SITE.phone} for a custom quote.` },
  { q: /web|website/i, a: "We build business, e-commerce, portfolio, booking, school, restaurant & real estate websites — fast, mobile-friendly, SEO-ready with WhatsApp integration." },
  { q: /app/i, a: "Mobile apps for salons, e-commerce, education, food delivery & booking. Login, payments, push notifications, chat support and order tracking included." },
  { q: /seo/i, a: "Full-stack SEO: keyword research, on-page, off-page, technical & local SEO + Google Business Profile. Monthly reports and ranking growth." },
  { q: /course|learn|sikh/i, a: "We teach Startup, Mindset, Networking, Communication, Public Speaking, Web Dev, App Dev, SEO, Design, Video Editing & Digital Marketing. Visit /courses." },
  { q: /contact|reach|number|phone|email/i, a: `Call ${SITE.phone}, email ${SITE.email}, or visit ${SITE.address}.` },
  { q: /hi|hello|hey|namaste/i, a: "Namaste! 🙏 I'm GPSN Assistant. Ask me about services, courses, pricing or how to get started." },
];

function answer(q: string) {
  for (const k of KB) if (k.q.test(q)) return k.a;
  return `Great question! For a detailed answer, ping us on WhatsApp ${SITE.phone} or email ${SITE.email}. We reply within an hour.`;
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm the GPSN AI assistant. How can I help you today?" },
  ]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const next: Msg[] = [...msgs, { role: "user", text }];
    setInput("");
    setMsgs(next);
    setTimeout(() => {
      setMsgs([...next, { role: "bot", text: answer(text) }]);
    }, 500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[460px] w-[340px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <strong>GPSN AI Assistant</strong>
            </div>
            <button aria-label="Close" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground" : "mr-auto max-w-[85%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-2"}>
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-border p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about services, pricing…" className="flex-1 rounded-full bg-secondary px-3 py-2 text-sm outline-none" />
            <button aria-label="Send" type="submit" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
      <button
        aria-label="Open chat"
        onClick={() => setOpen(!open)}
        className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow ring-4 ring-primary/20 transition hover:scale-105"
      >
        <Bot className="h-7 w-7" />
      </button>
    </div>
  );
}