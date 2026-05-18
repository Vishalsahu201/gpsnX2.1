export type CityData = {
  slug: string;
  name: string;
  region: string;
  hero: string;
  intro: string;
  areas: string[];
  industries: string[];
  faqs: { q: string; a: string }[];
};

export const CITIES: CityData[] = [
  {
    slug: "kanpur",
    name: "Kanpur",
    region: "Uttar Pradesh",
    hero: "#1 Digital Marketing & SEO Agency in Kanpur",
    intro:
      "GPSN Vishal is Kanpur's most trusted SEO and digital marketing partner — based in Govind Nagar, CTI. We help local Kanpur businesses rank #1 on Google Maps, get more WhatsApp leads, and build a brand that stands out in the city.",
    areas: ["Govind Nagar", "Kakadeo", "Swaroop Nagar", "Kalyanpur", "Naveen Market", "Kidwai Nagar", "Civil Lines", "Arya Nagar", "Panki", "Barra"],
    industries: ["Coaching Institutes", "Restaurants & Cafés", "Salons & Spas", "Real Estate", "Doctors & Clinics", "Boutiques & Saree Shops", "Gyms & Fitness", "Schools"],
    faqs: [
      { q: "How much does SEO cost in Kanpur?", a: "Local SEO packages for Kanpur businesses start affordably. Most clinics, salons and coaching institutes invest ₹8,000–₹25,000/month for ranking on Google Maps and the first page of Google." },
      { q: "How long to rank on the first page of Google in Kanpur?", a: "Local Kanpur keywords (like 'salon in Kakadeo' or 'coaching in Govind Nagar') typically rank in 4–8 weeks. Competitive keywords take 3–6 months." },
      { q: "Do you offer Google My Business optimization in Kanpur?", a: "Yes — GMB / Google Business Profile optimization, review strategy, geo-tagged posts and local citations are part of every Kanpur SEO package." },
    ],
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    region: "Uttar Pradesh",
    hero: "Top SEO & Digital Marketing Agency in Lucknow",
    intro:
      "Grow your Lucknow business with a Kanpur-headquartered agency that understands the UP market. From Hazratganj boutiques to Gomti Nagar restaurants, we help you dominate local search and Instagram in Lucknow.",
    areas: ["Hazratganj", "Gomti Nagar", "Aliganj", "Indira Nagar", "Aminabad", "Mahanagar", "Jankipuram", "Alambagh"],
    industries: ["Restaurants", "Fashion & Boutiques", "Real Estate", "Coaching Centers", "Wedding Photographers", "Doctors", "Event Planners"],
    faqs: [
      { q: "Do you serve clients in Lucknow remotely?", a: "Yes. We work 100% online with Lucknow clients via WhatsApp, Zoom and Google Meet — with monthly in-person visits available on request." },
      { q: "What's the best digital marketing strategy for Lucknow restaurants?", a: "A combination of Google Business Profile, Instagram Reels, Zomato/Swasty optimization and geo-targeted Meta Ads works best for Lucknow F&B brands." },
    ],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    region: "Delhi / Noida / Gurgaon",
    hero: "Performance-Driven SEO & Ads Agency for Delhi NCR",
    intro:
      "Delhi NCR is one of India's most competitive markets. We help D2C brands, startups, clinics and service businesses across Delhi, Noida, Gurgaon, Faridabad and Ghaziabad scale with SEO, Google Ads and Meta Ads that ROI-positive from month one.",
    areas: ["Connaught Place", "Saket", "Rohini", "Dwarka", "Noida Sector 18", "Greater Noida", "Gurgaon Cyber City", "Faridabad", "Ghaziabad"],
    industries: ["D2C Brands", "SaaS / Startups", "Clinics & Aesthetics", "EdTech", "Real Estate Builders", "B2B Services"],
    faqs: [
      { q: "Can a Kanpur agency really compete in Delhi NCR?", a: "Absolutely — we already manage SEO and ad campaigns for several Delhi/Noida brands. Lower overheads = better ROI for you, with the same world-class strategy." },
      { q: "Do you handle Google Ads for Delhi NCR e-commerce brands?", a: "Yes — Google Shopping, Performance Max, Meta Ads and full-funnel conversion tracking with GA4 + Server-side tagging." },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    region: "Maharashtra",
    hero: "SEO, Web & Performance Marketing Agency for Mumbai",
    intro:
      "From Bandra startups to Andheri agencies and Lower Parel D2C brands — we help Mumbai businesses grow with technical SEO, content marketing and performance ads.",
    areas: ["Bandra", "Andheri", "Lower Parel", "Powai", "Thane", "Navi Mumbai", "Borivali"],
    industries: ["D2C", "Media & Entertainment", "Real Estate", "Fintech", "Hospitality"],
    faqs: [
      { q: "Do you offer SEO for Mumbai real estate developers?", a: "Yes — micro-market landing pages, schema, lead-form integration and high-intent Google Ads are our specialty for Mumbai realty." },
    ],
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    region: "Karnataka",
    hero: "SEO & Growth Marketing Agency for Bangalore Startups",
    intro:
      "Bangalore startups choose us for technical SEO, programmatic content, and full-funnel performance marketing that scales from seed to Series B.",
    areas: ["Koramangala", "Indiranagar", "HSR Layout", "Whitefield", "Electronic City", "Jayanagar", "Marathahalli"],
    industries: ["SaaS", "Fintech", "EdTech", "D2C", "Healthtech"],
    faqs: [
      { q: "Do you specialize in SaaS SEO for Bangalore startups?", a: "Yes — keyword clustering, programmatic SEO, content briefs, link building and conversion-optimized landing pages built for SaaS funnels." },
    ],
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    region: "Uttar Pradesh",
    hero: "Digital Marketing & SEO Agency in Varanasi",
    intro:
      "Help your Varanasi business reach pilgrims, students and locals with smart local SEO, Google Business Profile optimization and conversion-focused websites.",
    areas: ["Lanka", "Sigra", "Bhelupur", "Mahmoorganj", "Cantt", "Sarnath"],
    industries: ["Hotels & Homestays", "Tour Operators", "Saree & Handloom", "Coaching", "Restaurants"],
    faqs: [
      { q: "Can you help my Varanasi hotel rank on Google?", a: "Yes — hotel SEO, OTA optimization (Booking.com, MMT), Google Hotel Ads and review strategy to drive direct bookings." },
    ],
  },
  {
    slug: "allahabad",
    name: "Prayagraj (Allahabad)",
    region: "Uttar Pradesh",
    hero: "SEO & Digital Marketing Agency in Prayagraj",
    intro:
      "We help coaching institutes, hospitals and small businesses in Prayagraj attract local students and customers with affordable SEO and social media marketing.",
    areas: ["Civil Lines", "Georgetown", "Allahpur", "Jhusi", "Naini"],
    industries: ["Coaching Institutes", "Hospitals", "Lawyers", "Restaurants"],
    faqs: [
      { q: "Do you offer coaching institute SEO in Prayagraj?", a: "Yes — we rank UPSC, SSC, banking and JEE coaching institutes for the most searched keywords in Prayagraj." },
    ],
  },
];

export const cityBySlug = (slug: string) => CITIES.find((c) => c.slug === slug);