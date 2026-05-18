import { Link } from "@tanstack/react-router";
import { Linkedin, Youtube, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-white">
              <img src={logo} alt={`${SITE.name} logo`} className="h-full w-full object-contain p-1" />
            </span>
            <h3 className="font-display text-xl font-bold">{SITE.name}</h3>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{SITE.tagline}. Building brands, products & founders from Kanpur to the world.</p>
          <div className="mt-5 flex gap-3">
            <a aria-label="LinkedIn" href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"><Linkedin className="h-4 w-4" /></a>
            <a aria-label="YouTube" href={SITE.socials.youtube} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"><Youtube className="h-4 w-4" /></a>
            <a aria-label="Instagram" href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/courses" className="hover:text-primary">Courses</Link></li>
            <li><Link to="/community" className="hover:text-primary">Community</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Web Development</li>
            <li>App Development</li>
            <li>SEO & Performance Ads</li>
            <li>Branding & Design</li>
            <li>Video & Social Media</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-primary" /><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-primary" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /><span>{SITE.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
    </footer>
  );
}