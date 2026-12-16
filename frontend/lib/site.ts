// Single place for all business details and copy. Edit here, the whole site updates.

export const site = {
  name: "Tech Domination",
  url: "https://techdomination.in",
  tagline: "Websites, apps & software for growing businesses",
  description:
    "Tech Domination is a Lucknow-based software development company building fast, SEO-ready websites, mobile apps and custom software for businesses across India.",
  // TODO: put your real details in .env.local (see .env.local.example)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919999999999",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@techdomination.in",
  hasRealPhone: Boolean(process.env.NEXT_PUBLIC_WHATSAPP),
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK ?? "",
};

export function waLink(message = "Hi Tech Domination, I'd like to discuss a project.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  includes: string[];
  forWho: string[];
  tech: string[];
  faqs: { q: string; a: string }[];
  art: "web" | "app" | "software";
};

export const services: Service[] = [
  {
    slug: "website-development-lucknow",
    num: "01",
    title: "Website Development",
    short: "Websites",
    summary:
      "Business websites, online stores and landing pages that load fast, look sharp on every phone and are built to be found on Google.",
    metaTitle: "Website Development in Lucknow",
    metaDescription:
      "Fast, SEO-ready business websites, e-commerce stores and landing pages built in Lucknow with Next.js and React. A site that looks sharp and gets found on Google.",
    h1: "Website development company in Lucknow",
    intro: [
      "Your website is often the first thing a customer sees. We design and build websites for Lucknow businesses that look sharp, load quickly and make it easy for a visitor to call, message or buy.",
      "Every site is built with Next.js and React, so pages are server-rendered and search engines can read them properly. Titles, descriptions, headings, sitemap and structured data are set up as part of the build, not as an afterthought.",
      "We plan the layout and the content structure first, so you see where the project is going before the code is written.",
    ],
    includes: [
      "Custom design, not a template",
      "Mobile-first, responsive layouts",
      "On-page SEO, sitemap and schema markup",
      "Contact forms and WhatsApp click-to-chat",
      "Online store and payment integration when needed",
      "Hosting, domain and deployment setup",
    ],
    forWho: [
      "Clinics and hospitals",
      "Coaching institutes and schools",
      "Shops and online sellers",
      "Manufacturers and fabricators",
      "Event and wedding companies",
      "Startups and professionals",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB"],
    faqs: [
      {
        q: "Can you build an online store?",
        a: "Yes. We build e-commerce websites with product pages, cart, checkout and payment gateway integration, all structured for search engines.",
      },
      {
        q: "Will the website work well on mobile?",
        a: "Yes. Most visitors in India browse on phones, so every layout is designed mobile-first and tested on small screens.",
      },
    ],
    art: "web",
  },
  {
    slug: "app-development-lucknow",
    num: "02",
    title: "Mobile App Development",
    short: "Apps",
    summary:
      "Android and iOS apps with clean interfaces and a solid backend, from booking and delivery apps to tools your team uses every day.",
    metaTitle: "Mobile App Development in Lucknow",
    metaDescription:
      "Mobile app development in Lucknow for Android and iOS. Clean UI, reliable backend and one codebase, built for startups and growing businesses across India.",
    h1: "Mobile app development company in Lucknow",
    intro: [
      "A good app does one job well. We help you decide what the first version should do, then design and build it for Android and iOS with a reliable backend behind it.",
      "Building with a shared codebase keeps cost and delivery time sensible for early-stage products, and the same backend can power your website and admin panel too.",
      "We keep the interface simple, because the apps people keep on their phones are the ones that are easy to use.",
    ],
    includes: [
      "Android and iOS from one codebase",
      "UI and UX design before development",
      "Backend, database and APIs",
      "Admin panel to manage your data",
      "Login, notifications and payments when needed",
      "Help with publishing on the app stores",
    ],
    forWho: [
      "Startups with a product idea",
      "Service and booking businesses",
      "Delivery and local commerce",
      "Teams that need an internal tool",
    ],
    tech: ["React Native", "Node.js", "Express", "MongoDB"],
    faqs: [
      {
        q: "Do I need an app or is a website enough?",
        a: "Many businesses start with a website and add an app later. We will tell you honestly which one fits your goal and budget before you commit.",
      },
      {
        q: "Can the app and website share the same backend?",
        a: "Yes. One backend can serve your app, your website and your admin panel, so your data stays in one place.",
      },
    ],
    art: "app",
  },
  {
    slug: "software-development-lucknow",
    num: "03",
    title: "Custom Software",
    short: "Software",
    summary:
      "CRM, inventory, billing, dashboards and automation built around how your business actually works, replacing spreadsheets and manual follow-ups.",
    metaTitle: "Custom Software Development in Lucknow",
    metaDescription:
      "Custom software development in Lucknow: CRM, inventory and billing systems, dashboards and automation bots built around the way your business works.",
    h1: "Custom software development company in Lucknow",
    intro: [
      "If your team runs on spreadsheets, WhatsApp groups and repeated manual work, custom software can take that load off. We build systems around your process rather than forcing your process into a generic tool.",
      "We have built multi-module CRM systems and automation bots that handle repetitive portal work. The approach is the same each time: map the workflow, define the modules, then build and release in phases.",
      "You get software your team can actually use, with clear roles, simple screens and data you can trust.",
    ],
    includes: [
      "CRM and lead management",
      "Inventory, store and production tracking",
      "Billing, quotations and reports",
      "Dashboards and role-based access",
      "Browser automation for repetitive portal work",
      "Phased delivery so you can start using it early",
    ],
    forWho: [
      "Manufacturers and fabricators",
      "Distributors and traders",
      "Service companies",
      "Any team drowning in spreadsheets",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Playwright"],
    faqs: [
      {
        q: "Why custom software instead of a ready-made tool?",
        a: "Ready-made tools work when your process is standard. When it is not, custom software saves the time spent on workarounds and fits your team exactly.",
      },
      {
        q: "Can the software be built in phases?",
        a: "Yes, and we recommend it. You start using the most important module first, and we add the rest as the project grows.",
      },
    ],
    art: "software",
  },
];

export type Project = {
  name: string;
  type: string;
  blurb: string;
  tags: string[];
  variant: "clinic" | "events" | "shop" | "industrial" | "crm" | "bot";
  tone: "paper" | "ink" | "blue";
  // Drop a project image into /public/work and set e.g. image: "/work/shilpi.jpg"
  image?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Dr. Shilpi Maternity Centre",
    type: "Healthcare website",
    blurb: "A calm, trustworthy website that helps patients find services and book a visit.",
    tags: ["React", "Tailwind CSS"],
    variant: "clinic",
    tone: "paper",
    image: "/work/dr-shilpi-homepage.png",
  },
  {
    name: "Bamboo Groves",
    type: "Event management web app",
    blurb: "A front end for an event company to present and manage its work.",
    tags: ["React", "TypeScript"],
    variant: "events",
    tone: "blue",
  },
  {
    name: "Kashtkart",
    type: "E-commerce storefront",
    blurb: "Product browsing and shopping experience designed around clean components.",
    tags: ["Next.js"],
    variant: "shop",
    tone: "ink",
  },
  {
    name: "Steel fabrication business, Lucknow",
    type: "Business website",
    blurb: "A strong, simple website that shows capabilities and makes enquiries easy.",
    tags: ["Next.js", "TypeScript"],
    variant: "industrial",
    tone: "paper",
  },
  {
    name: "DSS CRM",
    type: "Multi-module CRM",
    blurb: "A phased CRM covering store, inventory and production requirements.",
    tags: ["React", "Node.js"],
    variant: "crm",
    tone: "ink",
  },
  {
    name: "Tender Automation",
    type: "Portal automation bot",
    blurb: "A bot that handles repetitive e-bidding portal work for a vendor.",
    tags: ["Node.js", "Playwright"],
    variant: "bot",
    tone: "blue",
  },
];

export const process_steps = [
  {
    n: "01",
    t: "Discuss",
    d: "We understand your business, your customers and what you want the website, app or software to achieve.",
  },
  {
    n: "02",
    t: "Plan and design",
    d: "Layouts and flows are designed first, so you see the direction before any code is written.",
  },
  {
    n: "03",
    t: "Build",
    d: "Clean, fast code, shared in stages so you can give feedback along the way, not only at the end.",
  },
  {
    n: "04",
    t: "Launch and support",
    d: "We deploy, set up the SEO basics and stay available after launch for fixes and next steps.",
  },
];

export const principles = [
  {
    t: "Design first, then code",
    d: "You approve the look and structure before development starts, which avoids expensive changes later.",
  },
  {
    t: "SEO from day one",
    d: "Server-rendered pages, proper metadata, sitemap and structured data are part of every build.",
  },
  {
    t: "Fast on every phone",
    d: "Optimised images, lean code and mobile-first layouts, because most of your visitors are on mobile.",
  },
  {
    t: "Talk to the builders",
    d: "A small studio means you speak directly to the people designing and building your project.",
  },
];

export const industries = [
  "Clinics and hospitals",
  "Coaching and schools",
  "Retail and e-commerce",
  "Manufacturers and fabricators",
  "Events and weddings",
  "Real estate",
  "Restaurants and cafes",
  "Startups",
];

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on the number of pages and the features you need. After a short discussion we send a clear quote with scope and timeline before any work begins.",
  },
  {
    q: "How long does a project take?",
    a: "A typical business website takes a few weeks, while apps and custom software take longer. We agree on a timeline up front and tell you early if anything changes.",
  },
  {
    q: "Will my website rank on Google?",
    a: "We build every site to be SEO-ready: fast, server-rendered, with proper metadata, sitemap and structured data. Rankings also depend on competition, content and time, so nobody can honestly promise a number one spot. We set the foundation and tell you what to do next.",
  },
  {
    q: "Do you work with businesses outside Lucknow?",
    a: "Yes. We are based in Lucknow and work with clients across India over calls and WhatsApp.",
  },
  {
    q: "Do you also build mobile apps and custom software?",
    a: "Yes. Along with websites we build Android and iOS apps and custom software such as CRM, inventory and automation tools.",
  },
  {
    q: "What do I need to get started?",
    a: "Your business details, your logo, and any content or photos you already have. If you do not have everything, we will help you work it out in the first call.",
  },
];
