export const site = {
  name: "Big Loans",
  tagline: "Fast & Reliable Loan Solutions",
  description:
    "A new lending partner for personal, business, home & more—built for speed, clarity, and transparent terms.",
  phone: "+91 96052 56108",
  phoneTel: "+919605256108",
  whatsapp: "919605256108",
  email: "bigloans@gmail.com",
  address: {
    line1: "Ancheri",
    city: "Thrissur, Kerala",
    country: "India",
  },
  hours: "Mon–Sat: 8:00 AM – 6:00 PM",
} as const;

export function buildWaLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const waLink = buildWaLink("Hi Big Loans, I'd like to discuss about the processes to get a loan.");
