import { createPhotographerDemo } from "./index";
import type { PhotographerDemo, PhotographerPhoto, PhotographerReel } from "./types";

const sample = (id: string, alt: string, category: PhotographerPhoto["category"]): PhotographerPhoto => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`,
  alt: `Sample photo: ${alt}`,
  category,
  sample: true,
});

const photos: PhotographerPhoto[] = [
  sample("1519741497674-611481863552", "couple walking down the aisle", "candid"),
  sample("1511285560929-80b456fea0bc", "wedding ceremony", "traditional"),
  sample("1465495976277-4387d4b0b4c6", "hands with henna and flowers", "haldi-mehndi"),
  sample("1583939003579-730e3918a45a", "couple in wedding dress", "candid"),
  sample("1606800052052-a08af7148866", "couple holding hands", "portraits"),
  sample("1522673607200-164d1b6ce486", "couple portrait", "portraits"),
  sample("1520854221256-17451cc331bf", "bride with bouquet", "portraits"),
  sample("1519225421980-715cb0215aed", "wedding table setting", "traditional"),
  sample("1469371670807-013ccf25f16a", "outdoor wedding celebration", "candid"),
  sample("1529634806980-85c3dd6d34ac", "pre-wedding couple", "pre-wedding"),
  sample("1537633552985-df8429e8048b", "bride portrait", "portraits"),
  sample("1591604466107-ec97de577aff", "wedding couple outdoors", "pre-wedding"),
  sample("1587271636175-90d58cdad458", "haldi celebration colours", "haldi-mehndi"),
  sample("1515934751635-c81c6bc9a2d8", "couple at sunset", "pre-wedding"),
  sample("1532712938310-34cb3982ef74", "traditional wedding details", "traditional"),
  sample("1494774157365-9e04c6720e47", "couple laughing together", "candid"),
];

const reels: PhotographerReel[] = [
  { src: "https://www.instagram.com/theforeverstudio_/", title: "Zuhaib Bergis — featured reel by Forever Studio (@theforeverstudio_)", aspect: "9:16", autoplayMuted: true, sample: true },
  { src: "https://www.instagram.com/theforeverstudio_/", title: "Forever Studio on Instagram (@theforeverstudio_) — wedding highlights", aspect: "9:16", autoplayMuted: true, sample: true },
  { src: "https://www.instagram.com/theforeverstudio_/", title: "Forever Studio on Instagram (@theforeverstudio_) — behind the scenes", aspect: "9:16", autoplayMuted: true, sample: true },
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
  reels,
});

export const FOREVER_STUDIO: PhotographerDemo = {
  ...base,
  tagline: "Wedding Photography & Films",
  instagramHandle: "theforeverstudio_",
  hero: { ...base.hero, photo: photos[0] },
  about: {
    heading: "About Forever Studio",
    body: "Forever Studio shoots weddings the way they felt: candid frames, honest films and portraits with room to breathe. The team covers haldi and mehndi through to the reception, keeps the day relaxed, and delivers edited photos and films in an online gallery you can share with family anywhere.",
    citiesCovered: ["Delhi NCR", "Jaipur", "Udaipur", "Goa"],
  },
  stories: [
    { title: "A complete wedding story", city: "Delhi NCR", summary: "Getting ready, ceremony, portraits and reception, told start to finish. Replace with a real wedding and its cover photo.", cover: photos[1] },
    { title: "Haldi to reception", summary: "Colour, family and the small moments between the big ones, across two days of celebrations.", cover: photos[12] },
    { title: "A destination celebration", city: "Udaipur", summary: "Portraits at golden hour and a film that follows the couple through the whole weekend.", cover: photos[13] },
  ],
  terms: [
    "50% advance to block your date; the balance is due on the wedding day.",
    "Edited photos and films are delivered in 6 to 8 weeks.",
    "Destination weddings: travel and stay are charged at actuals.",
    "Prices are valid until 31 March 2027.",
  ],
};
