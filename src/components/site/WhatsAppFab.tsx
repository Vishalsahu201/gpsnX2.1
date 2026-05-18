import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { SITE } from "@/lib/site";

export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const [pop, setPop] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPop(true), 4000);
    return () => clearTimeout(t);
  }, []);
  const link = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent("Hi GPSN Vishal, I'd like to know more about your services.")}`;
  return (
    <div className="fixed bottom-5 left-5 z-50">
      {pop && !open && (
        <button
          onClick={() => setOpen(true)}
          className="mb-3 flex max-w-[260px] items-start gap-3 rounded-2xl bg-card p-3 text-left text-sm shadow-card animate-in fade-in slide-in-from-bottom-2"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
            <MessageCircle className="h-5 w-5" />
          </span>
          <span>
            <strong className="block">Hey 👋 Need help?</strong>
            <span className="text-muted-foreground">Chat with us on WhatsApp — we reply fast.</span>
          </span>
        </button>
      )}
      {open && (
        <div className="mb-3 w-[280px] rounded-2xl border border-border bg-card p-4 shadow-card">
          <div className="flex items-center justify-between">
            <strong>WhatsApp Chat</strong>
            <button aria-label="Close" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Tap below to start a chat with GPSN Vishal team.</p>
          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full bg-[#25D366] px-4 py-2 text-center text-sm font-semibold text-white">
            Open WhatsApp
          </a>
        </div>
      )}
      <a
        aria-label="WhatsApp"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow ring-4 ring-[#25D366]/20 transition hover:scale-105"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}