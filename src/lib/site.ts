export const site = {
  name: "Apex Sprinkler Repair",
  shortName: "Apex Sprinkler Repair",
  phone: "(208) 555-0100", // TODO: real phone number needed — Facebook page (facebook.com/61575594220538) blocked automated fetch; confirm with client
  phoneHref: "tel:+12085550100", // TODO: real phone number needed
  email: "info@apexsprinklerrepair.com", // placeholder — confirm with client
  address: "Boise, ID", // mobile irrigation service, no storefront/counter
  mapsHref: "https://maps.google.com/?q=Boise,+ID",
  hours: "Call ahead to confirm today's hours",
  tagline: "Boise's sprinkler & irrigation repair specialist — fast fixes, honest pricing.",
  serving: "Sprinkler repair, irrigation service & backflow testing across the Treasure Valley",
  city: "Boise",
  region: "the Treasure Valley", // broader service region, used in narrative copy
  license: "", // leave blank — no license number provided

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Fast Fixes · Fair Prices", // only shown in wordmark mode
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Boise's sprinkler & irrigation repair specialist — call ahead to confirm today's hours",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Sprinkler and irrigation repair, spring start-up, winterization and controller programming for homes and businesses across Boise and the Treasure Valley. Mobile service — we come to you.",
  footerVisitLine: "Mobile service — no storefront, we come to you",
  footerAreaSuffix: "and surrounding Treasure Valley communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Sprinkler acting up?",
  ctaHeadingAccent: "Let's get it fixed.",
  ctaSub:
    "Call, text, or send a message — tell us what's going on and we'll get a technician scheduled to your Boise-area property.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "droplets" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Apex Sprinkler Repair. What can we help you with?",
    quick: [
      { key: "repair", label: "💧 Sprinkler repair" },
      { key: "startup", label: "🌱 Spring start-up" },
      { key: "winterize", label: "❄️ Winterization / blowout" },
      { key: "schedule", label: "📅 Schedule a visit" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      repair: "Sprinkler repair",
      startup: "Spring start-up",
      winterize: "Winterization / blowout",
      schedule: "Scheduling",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's going on with your system — a broken head, low pressure, no power to the controller, or something else?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Apex Sprinkler Repair | Sprinkler & Irrigation Repair in Boise, ID",
      description:
        "Apex Sprinkler Repair fixes broken sprinkler heads, leaks, valves and controllers across Boise, ID and the Treasure Valley. Spring start-up, winterization and repairs — call ahead to confirm today's hours.",
      keywords: [
        "sprinkler repair Boise ID",
        "irrigation repair Boise",
        "sprinkler system repair Treasure Valley",
        "spring start-up sprinkler Boise",
        "winterization sprinkler blowout Boise",
        "irrigation controller repair Boise",
        "backflow testing Boise",
        "lawn sprinkler technician Boise",
      ],
    },
    services: {
      title: "Services | Apex Sprinkler Repair — Boise, ID",
      description:
        "Sprinkler repair, system installs, spring start-up, winterization/blowout, controller programming and leak detection — Apex Sprinkler Repair, serving Boise and the Treasure Valley.",
    },
    contact: {
      title: "Contact | Apex Sprinkler Repair — Boise, ID",
      description:
        "Reach Apex Sprinkler Repair for sprinkler and irrigation service across Boise, ID and the Treasure Valley. Mobile service, no storefront — call ahead to confirm today's hours.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61575594220538", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Boise,+ID", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Sprinkler Repair",
  "System Install",
  "Spring Start-Up",
  "Winterization / Blowout",
  "Controller / Timer Programming",
  "Leak Detection",
  "Something Else",
];
export const contactFormButtonLabel = "Request Service";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Sprinkler Repair", icon: "wrench" },
  { label: "Leak Detection", icon: "droplets" },
  { label: "Spring Start-Up", icon: "gauge" },
  { label: "Winterization", icon: "showerhead" },
];

// "Tired of…" pain points
export const painPoints = [
  "A sprinkler zone that won't shut off — or won't turn on",
  "Brown patches from a broken or clogged head",
  "A controller that resets itself or won't hold a schedule",
  "Water pooling in the yard from a hidden line leak",
  "Forgetting to blow out the system before the first freeze",
  "Calling around and never getting a callback",
];

// 2x2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Fast, Reliable Repairs",
    desc: "Broken heads, valve issues and leaks diagnosed and fixed on the same visit whenever possible.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "You'll know the cost before we start — no surprise charges once the work is underway.",
  },
  {
    icon: "store",
    title: "Real Irrigation Know-How",
    desc: "We work on sprinkler systems every day — controllers, valves, zones and heads from every major brand.",
  },
  {
    icon: "warehouse",
    title: "Mobile & Local",
    desc: "No storefront to visit — we come straight to your Boise-area property, ready to diagnose and repair.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Fast diagnosis of sprinkler and irrigation issues",
  "Upfront pricing before any work begins",
  "Spring start-up and fall winterization scheduling",
  "Controller and timer programming help",
  "Residential and light commercial systems, done right",
];

// Honest trust strip
export const trustBadges = [
  "Upfront Pricing",
  "Mobile Service",
  "Same-Week Scheduling",
  "Spring & Fall Service",
  "Residential & Commercial",
  "Local & Reliable",
];

// What We Do (image cards)
export const services = [
  {
    title: "Sprinkler Repair",
    desc: "Broken, leaking or misaligned heads, stuck valves and low-pressure zones — diagnosed and fixed with a clear price before we start.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "System Installs",
    desc: "New sprinkler zones or a full irrigation system layout, designed and installed to cover your lawn and beds evenly.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Spring Start-Up",
    desc: "System pressurized, heads checked and adjusted, and controller programmed so your lawn is ready the moment the season turns.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Winterization / Blowout",
    desc: "Compressed-air blowout to clear every line before the first hard freeze — protecting your pipes, valves and heads from winter damage.",
    img: "/images/tools.jpg",
  },
  {
    title: "Controller & Timer Programming",
    desc: "Smart or standard controllers set up and programmed for your yard's actual watering needs — no more guessing at the dial.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Leak Detection",
    desc: "Hidden line leaks found and repaired before they run up your water bill or drown out a section of lawn.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Fast, Dependable Service",
    desc: "We show up when we say we will and get most repairs done in a single visit.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start — no surprise numbers once the work is underway.",
  },
  {
    title: "Real Irrigation Expertise",
    desc: "Sprinkler systems are what we do — controllers, valves, zones, heads and everything in between.",
  },
  {
    title: "Mobile, Not a Call Center",
    desc: "A local technician comes straight to your property — straight answers, fair prices, every visit.",
  },
];

export const steps = [
  {
    title: "Call or Message Us",
    desc: "Tell us what's going on — a broken head, a dead zone, or time for start-up/winterization.",
  },
  {
    title: "We Schedule a Visit",
    desc: "We'll get a technician out to your property, usually within the week.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One clear number before any work starts.",
  },
  {
    title: "The Repair Gets Done Right",
    desc: "Heads, valves, lines and controllers fixed properly — not just patched.",
  },
  {
    title: "Your System's Ready to Go",
    desc: "Every zone running evenly and your controller set the way you want it.",
  },
];

export const testimonials = [
  {
    name: "Melissa T. (placeholder — confirm with client before publishing)",
    area: "Boise, ID",
    text: "Had a zone that wouldn't shut off and was flooding part of the yard. Apex found the bad valve and had it fixed the same day. Straightforward pricing, no runaround.",
  },
  {
    name: "Grant P. (placeholder — confirm with client before publishing)",
    area: "Meridian, ID",
    text: "Called for spring start-up and they caught two broken heads I didn't even know about. Lawn's looked even ever since.",
  },
  {
    name: "Dana K. (placeholder — confirm with client before publishing)",
    area: "Eagle, ID",
    text: "Booked winterization before the first freeze and it was easy to schedule. Technician was quick and explained everything he did.",
  },
];

export const areas = [
  "Boise",
  "Meridian",
  "Eagle",
  "Nampa",
  "Caldwell",
  "Star",
  "Kuna",
  "Garden City",
  "Middleton",
  "Hidden Springs",
];

export const faqs = [
  {
    q: "What areas do you service?",
    a: "We're a mobile sprinkler and irrigation service covering Boise and the surrounding Treasure Valley — including Meridian, Eagle, Nampa, Caldwell, Star and Kuna.",
  },
  {
    q: "How fast can you get someone out for a repair?",
    a: "Most non-emergency calls are scheduled within the week. Call or message us and we'll give you a real timeline for your property.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price before any repair begins — no surprise numbers once the job is underway.",
  },
  {
    q: "Do you handle spring start-up and fall winterization?",
    a: "Yes — both are core services. Spring start-up gets your system pressurized and adjusted for the season; winterization blows out every line before the first hard freeze.",
  },
  {
    q: "Can you reprogram my sprinkler controller?",
    a: "Yes, for smart controllers and standard timer boxes alike. We'll set your schedule to match your yard's actual watering needs.",
  },
  {
    q: "Do you find hidden leaks in irrigation lines?",
    a: "Yes. If you're seeing pooling water, a soggy patch, or an unexplained jump in your water bill, we can track down and repair the source.",
  },
  {
    q: "Do you work on residential and commercial systems?",
    a: "Both. From a homeowner's backyard system to a small commercial property's irrigation, we handle the repair and maintenance work.",
  },
  {
    q: "Do I need to be home for the appointment?",
    a: "Not always — as long as we can access the controller and the yard, many repairs can be done without you present. Ask when you schedule.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Sprinkler repairs" },
  { img: "/images/pipes.jpg", title: "System installs" },
  { img: "/images/fixtures.jpg", title: "Spring start-up" },
  { img: "/images/tools.jpg", title: "Winterization / blowout" },
  { img: "/images/fittings.jpg", title: "Controller programming" },
  { img: "/images/faucet.jpg", title: "Leak detection" },
  { img: "/images/commercial.jpg", title: "Residential & commercial systems" },
  { img: "/images/home.jpg", title: "Every yard, done right" },
];
