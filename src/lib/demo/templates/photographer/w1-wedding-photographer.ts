import type { PhotographerDemo } from "./types";

export const W1_WEDDING_PHOTOGRAPHER: PhotographerDemo = {
  templateId: "w1-wedding-photographer",
  studioName: "Your Studio Name",
  tagline: "Wedding photography and films",
  whatsapp: "910000000000",
  hero: {
    headline: "Your wedding, told frame by frame.",
    subline: "Candid photography and films, packages with clear prices, and a date check that lands on WhatsApp.",
    ctas: ["Check your date", "View portfolio"],
    bookingNote: "Now booking the coming wedding season.",
  },
  about: {
    heading: "About the studio",
    body: "Who shoots, how the day runs, and what couples get at the end. Replace with the studio's own words and real photo.",
    citiesCovered: ["Delhi NCR"],
  },
  stories: [
    {
      title: "A complete wedding story",
      summary: "Getting ready, ceremony, portraits and reception, told start to finish. Replace with a real wedding and its cover photo.",
    },
  ],
  portfolio: {
    filters: ["candid", "traditional", "haldi-mehndi", "portraits", "pre-wedding"],
    photos: [],
    lightbox: true,
    sampleNote: "Sample photos, replaced with your real work.",
  },
  reels: {
    items: [],
    behaviour: "Vertical 9:16 cards, muted autoplay in view, tap play/pause, mute toggle, progress bar, swipe on mobile, grid on desktop. Featured best-work reel first.",
  },
  timeline: [
    { label: "Getting ready", body: "Details, outfits and the quiet moments before it all begins." },
    { label: "Ceremony", body: "The rituals and reactions, covered candidly without getting in the way." },
    { label: "Portraits", body: "A short, relaxed portrait session for the couple and families." },
    { label: "Reception", body: "Entries, speeches, dancing and the celebration to close the day." },
  ],
  packages: [
    {
      name: "Essential",
      coverage: "1 day, 6 hours",
      team: ["1 photographer"],
      deliverables: ["Edited photos", "Online gallery"],
    },
    {
      name: "Signature",
      coverage: "1 day, 8 hours",
      team: ["1 photographer", "1 cinematographer"],
      deliverables: ["Edited photos", "Highlight film", "Online gallery"],
    },
    {
      name: "Grand",
      coverage: "2 days",
      team: ["2 photographers", "2 cinematographers"],
      deliverables: ["Edited photos", "Highlight film", "Full film", "Premium album", "Online gallery"],
    },
  ],
  terms: [
    "Prices only from the studio's own price list.",
    "Engagement and destination options quoted around dates and city.",
  ],
  process: [
    { label: "Enquiry", body: "Send your date, city and package on WhatsApp and get a reply with availability." },
    { label: "Date confirmed", body: "The date is blocked once the booking terms are agreed in writing." },
    { label: "The shoot", body: "The team arrives early, covers the day as planned and keeps things relaxed." },
    { label: "Delivery", body: "Edited photos and films are shared in an online gallery, with albums to follow." },
  ],
  faq: [
    {
      question: "Is our date available?",
      answer: "Send the date on WhatsApp and the studio will confirm availability and the next steps.",
      generic: true,
    },
    {
      question: "Do you travel for weddings?",
      answer: "Yes, destination weddings are quoted around the dates, city and team needed.",
      generic: true,
    },
    {
      question: "When do we get our photos and film?",
      answer: "Delivery timelines are agreed in writing before booking, with a preview set shared first.",
    },
  ],
  services: [
    { name: "Weddings", body: "Candid and traditional coverage of the full wedding day." },
    { name: "Engagements", body: "Ring ceremonies and engagement celebrations, photo and film." },
    { name: "Pre-wedding", body: "A relaxed shoot at a location that means something to you." },
    { name: "Destination", body: "Weddings in Jaipur, Udaipur, Goa and beyond, quoted per trip." },
  ],
  loveNotes: [],
  destinations: ["Delhi NCR", "Jaipur", "Udaipur", "Goa"],
  enquiry: { fields: ["name", "date", "city", "package"], channel: "whatsapp" },
  theme: { palette: "ivory-maroon-gold", display: "serif", mobileFirst: true },
};
