import { createPhotographerDemo } from "./index";
import type { PhotographerDemo, PhotographerPhoto } from "./types";

const sample = (id: string, alt: string, category: PhotographerPhoto["category"]): PhotographerPhoto => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`,
  alt: `Sample photo: ${alt}`,
  category,
  sample: true,
});

const photos: PhotographerPhoto[] = [
  sample("photo-1519741497674-611481863552", "couple walking down the aisle", "candid"),
  sample("photo-1511285560929-80b456fea0bc", "wedding ceremony", "traditional"),
  sample("photo-1465495976277-4387d4b0b4c6", "hands with henna and flowers", "haldi-mehndi"),
  sample("photo-1522673607200-164d1b6ce486", "couple portrait", "portraits"),
  sample("photo-1529634806980-85c3dd6d34ac", "pre-wedding couple", "pre-wedding"),
  sample("photo-1583939003579-730e3918a45a", "couple in wedding dress", "candid"),
];

const base = createPhotographerDemo({
  studioName: "Forever Studio",
  whatsapp: "917015266334",
  bookingNote: "Now booking Nov 2026 to Feb 2027.",
  packages: [
    { name: "Intimate", price: "₹55,000", coverage: "1 day, up to 6 hours", team: ["1 photographer", "1 cinematographer"], deliverables: ["Edited photos", "Highlight film", "Online gallery"] },
    { name: "Signature", price: "₹75,000", coverage: "1 day, up to 8 hours", team: ["2 photographers", "1 cinematographer"], deliverables: ["Edited photos", "Highlight film", "Teaser reel", "Online gallery"] },
    { name: "Grand", price: "₹1,25,000", coverage: "2 days, all events", team: ["2 photographers", "2 cinematographers"], deliverables: ["Edited photos", "Highlight film", "Full film", "Premium album", "Online gallery"] },
    { name: "Engagement", price: "₹35,000", coverage: "1 event, up to 4 hours", team: ["1 photographer"], deliverables: ["Edited photos", "Online gallery"] },
    { name: "Engagement with film", price: "₹60,000", coverage: "1 event, up to 6 hours", team: ["1 photographer", "1 cinematographer"], deliverables: ["Edited photos", "Highlight film", "Online gallery"] },
  ],
  photos,
  reels: [
    {
      src: "https://www.instagram.com/theforeverstudio_/",
      title: "Zuhaib Bergis — featured reel by Forever Studio (@theforeverstudio_)",
      aspect: "9:16",
      autoplayMuted: true,
      sample: true,
    },
  ],
});

export const FOREVER_STUDIO: PhotographerDemo = {
  ...base,
  tagline: "Wedding Photography & Films",
  instagramHandle: "theforeverstudio_",
  hero: { ...base.hero, photo: photos[0] },
  terms: [
    "50% advance to block your date; the balance is due on the wedding day.",
    "Edited photos and films are delivered in 6 to 8 weeks.",
    "Destination weddings: travel and stay are charged at actuals.",
    "Prices are valid until 31 March 2027.",
  ],
};
