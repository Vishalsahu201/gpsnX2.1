import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ChatBot } from "@/components/site/ChatBot";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { SITE } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <p className="mt-3 text-muted-foreground">This page doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Try again</button>
      </div>
    </div>
  );
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": SITE.url + "/#organization",
  name: SITE.name,
  alternateName: ["GPSN", "GPSN Vishal Digital Agency", "GPSN Vishal Kanpur"],
  description: "GPSN Vishal is a leading digital marketing agency and startup learning platform in Kanpur, Uttar Pradesh — offering web development, app development, SEO, social media marketing, Google Ads, Meta Ads, branding, video editing, and online courses on startup, mindset, networking, public speaking and digital skills.",
  url: SITE.url,
  logo: SITE.url + "/favicon.ico",
  image: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0ffe09af-2eb3-4bd2-b917-dacf9685068e/id-preview-575ac72c--1c59293f-7185-43da-aabf-5873bf78e559.lovable.app-1778237474874.png",
  email: SITE.email,
  telephone: SITE.phone,
  priceRange: "₹₹",
  foundingDate: "2022",
  founder: { "@type": "Person", name: "GPSN Vishal", jobTitle: "Founder & Digital Marketing Strategist" },
  areaServed: [
    { "@type": "City", name: "Kanpur" },
    { "@type": "State", name: "Uttar Pradesh" },
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "Worldwide" },
  ],
  knowsAbout: [
    "SEO", "Local SEO", "Digital Marketing", "Web Development", "App Development",
    "Google Ads", "Meta Ads", "Facebook Ads", "Instagram Marketing", "YouTube SEO",
    "Branding", "Logo Design", "Video Editing", "Content Marketing", "Lead Generation",
    "Conversion Optimization", "Startup Mentorship", "Public Speaking", "Networking",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Govind Nagar, CTI",
    addressLocality: "Kanpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "208022",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 26.4499, longitude: 80.3319 },
  contactPoint: [{
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "customer service",
    email: SITE.email,
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  }],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "120", bestRating: "5" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing & Development Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Search Engine Optimization (SEO)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Local SEO Kanpur" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads Management" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Meta & Instagram Ads" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & Graphic Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Video Editing & Reels" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lead Generation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Startup Course & Mentorship" } },
    ],
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    opens: "09:00", closes: "20:00",
  }],
  sameAs: [SITE.socials.linkedin, SITE.socials.youtube, SITE.socials.instagram],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE.url + "/#website",
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": SITE.url + "/#organization" },
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: SITE.url + "/blog?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What services does GPSN Vishal offer?", acceptedAnswer: { "@type": "Answer", text: "GPSN Vishal offers SEO, local SEO, web & app development, Google Ads, Meta Ads, branding, video editing, content marketing, lead generation and online courses on startup, mindset, networking and digital skills." } },
    { "@type": "Question", name: "Where is GPSN Vishal based?", acceptedAnswer: { "@type": "Answer", text: "GPSN Vishal is based in Govind Nagar, CTI, Kanpur, Uttar Pradesh, India and serves clients across India and worldwide." } },
    { "@type": "Question", name: "How much does SEO cost in Kanpur?", acceptedAnswer: { "@type": "Answer", text: "Our SEO packages start affordably for local businesses in Kanpur. Contact us on WhatsApp for a free SEO audit and custom quote." } },
    { "@type": "Question", name: "Do you provide digital marketing courses?", acceptedAnswer: { "@type": "Answer", text: "Yes, GPSN Vishal runs a learning platform with courses on startup, business mindset, networking, communication, public speaking, digital marketing, web development, app development, SEO, graphic design and video editing." } },
    { "@type": "Question", name: "How long does it take to rank on Google?", acceptedAnswer: { "@type": "Answer", text: "Local SEO results can show in 4–8 weeks. Competitive national keywords typically take 3–6 months with consistent on-page SEO, technical SEO, content marketing and backlink building." } },
  ],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "GPSN Vishal — #1 Digital Marketing Agency Kanpur | SEO, Web, App, Ads & Startup Courses" },
      { name: "description", content: "GPSN Vishal — best digital marketing agency in Kanpur for SEO, local SEO, web & app development, Google Ads, Meta Ads, branding, video editing & lead generation. Plus startup, mindset, networking, public speaking & digital skill courses. Free consultation." },
      { name: "keywords", content: "GPSN Vishal, digital marketing agency Kanpur, SEO services Kanpur, best SEO company Kanpur, local SEO Kanpur, web development Kanpur, app development Kanpur, Google Ads agency Kanpur, Meta Ads Kanpur, Facebook Ads Kanpur, Instagram marketing, YouTube SEO, branding agency Kanpur, logo design, video editing, lead generation, startup course, business mindset course, networking skills course, communication skills training, public speaking training, digital marketing course, website development course, app development course, SEO training, graphic design course, video editing course, entrepreneur training, startup mentorship, business growth training, GPSN, Vishal Kanpur, freelancer Kanpur, content marketing, performance marketing, conversion rate optimization, backlink building, on-page SEO, off-page SEO, technical SEO" },
      { name: "author", content: "GPSN Vishal" },
      { name: "publisher", content: "GPSN Vishal" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "bingbot", content: "index, follow" },
      { name: "language", content: "English" },
      { name: "geo.region", content: "IN-UP" },
      { name: "geo.placename", content: "Kanpur" },
      { name: "geo.position", content: "26.4499;80.3319" },
      { name: "ICBM", content: "26.4499, 80.3319" },
      { name: "rating", content: "General" },
      { name: "revisit-after", content: "3 days" },
      { name: "distribution", content: "global" },
      { name: "coverage", content: "Worldwide" },
      { name: "target", content: "all" },
      { name: "theme-color", content: "#0a0a0a" },
      { httpEquiv: "content-language", content: "en-IN" },
      { property: "og:site_name", content: "GPSN Vishal" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: SITE.url },
      { property: "og:title", content: "GPSN Vishal — #1 Digital Marketing Agency Kanpur | SEO, Web, App, Ads" },
      { property: "og:description", content: "Grow your business with Kanpur's top digital marketing agency. SEO, web/app dev, Google & Meta Ads, branding, plus startup & skill courses." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@gpsnvishal" },
      { name: "twitter:creator", content: "@gpsnvishal" },
      { name: "twitter:title", content: "GPSN Vishal — #1 Digital Marketing Agency Kanpur" },
      { name: "twitter:description", content: "SEO, web/app development, Google & Meta Ads, branding + startup courses. Kanpur, India." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0ffe09af-2eb3-4bd2-b917-dacf9685068e/id-preview-575ac72c--1c59293f-7185-43da-aabf-5873bf78e559.lovable.app-1778237474874.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "GPSN Vishal — Digital Marketing Agency Kanpur" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0ffe09af-2eb3-4bd2-b917-dacf9685068e/id-preview-575ac72c--1c59293f-7185-43da-aabf-5873bf78e559.lovable.app-1778237474874.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/favicon.ico" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
      { rel: "canonical", href: SITE.url },
      { rel: "alternate", hrefLang: "en-IN", href: SITE.url },
      { rel: "alternate", hrefLang: "x-default", href: SITE.url },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(orgJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen">
        <Header />
        <main><Outlet /></main>
        <Footer />
        <WhatsAppFab />
        <ChatBot />
      </div>
    </QueryClientProvider>
  );
}
