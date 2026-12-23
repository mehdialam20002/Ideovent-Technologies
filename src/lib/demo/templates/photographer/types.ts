/** Wedding photographer demo template data shape. Not a DemoKind yet: dental touches 60+ files, adding without renderer breaks admin. Typed module following shape.ts rules: fiction marked, sample labelled, no fake reviews/stats, prices only from studio. Maps onto DemoSite.photographer later. See README. */
export type PortfolioCategory = "candid" | "traditional" | "haldi-mehndi" | "portraits" | "pre-wedding";
export interface PhotographerPhoto { src: string; alt: string; category: PortfolioCategory; sample?: boolean; }
export interface PhotographerReel { src: string; poster?: string; title: string; aspect: "9:16" | "16:9"; autoplayMuted: boolean; sample?: boolean; }
export interface PhotographerPackage { name: string; price?: string; coverage: string; team: string[]; deliverables: string[]; }
export interface PhotographerStory { title: string; city?: string; summary: string; cover?: PhotographerPhoto; }
export interface PhotographerFaq { question: string; answer: string; generic?: boolean; }
export interface PhotographerDemo {
  templateId: "w1-wedding-photographer"; studioName: string; tagline: string; city?: string; whatsapp?: string;
  hero: { headline: string; subline: string; ctas: ["Check your date", "View portfolio"]; bookingNote?: string; photo?: PhotographerPhoto };
  about: { heading: string; body: string; citiesCovered: string[] };
  stories: PhotographerStory[];
  portfolio: { filters: PortfolioCategory[]; photos: PhotographerPhoto[]; lightbox: true; sampleNote: string };
  reels: { featured?: PhotographerReel; items: PhotographerReel[]; behaviour: string };
  timeline: { label: string; body: string }[]; packages: PhotographerPackage[]; terms: string[];
  process: { label: string; body: string }[]; faq: PhotographerFaq[];
  services: { name: string; body: string }[]; loveNotes: { quote: string; couple: string }[];
  destinations: string[]; instagramHandle?: string;
  enquiry: { fields: ["name", "date", "city", "package"]; channel: "whatsapp" };
  theme: { palette: "ivory-maroon-gold"; display: "serif"; mobileFirst: true };
}
