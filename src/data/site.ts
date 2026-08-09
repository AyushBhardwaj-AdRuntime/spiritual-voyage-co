export const site = {
  name: "SafarXGlobal",
  legalName: "AL HASAN TRAVEL & TOURS",
  mission:
    "Guided Umrah and Ziyarah journeys to Makkah and Madinah, arranged with care so your attention can stay where it belongs.",
  email: "info@safarxglobal.com",
  phone: "098457 91555",
  phoneHref: "tel:+919845791555",
  whatsapp: "https://wa.me/919845791555",
  address: "145, Mosque Rd, Fraser Town, Bengaluru, Karnataka 560005",
  responsePromise: "We reply within 24 hours.",
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact" },
] as const;
