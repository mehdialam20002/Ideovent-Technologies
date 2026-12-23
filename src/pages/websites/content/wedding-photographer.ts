import { ONE_TIME, PLANS, bandRange, monthlyLine, termLine } from "../../../lib/pricing";
import { STEPS_BOTH } from "../shared";
import type { WebsitePage } from "../types";
const s = PLANS.starter; const g = PLANS.growth;
export const weddingPhotographer: WebsitePage = {
  id: "wedding-photographer", path: "/websites/wedding-photographer",
  crumbs: [{ name: "Websites", path: "/websites" }, { name: "Wedding photographer website", path: "/websites/wedding-photographer" }],
  intro: [
    "Before a couple books you, they look for your work, your packages and whether their date is free. If all they find is an Instagram grid, they have to scroll, DM and wait — and the studio that answered with prices first usually gets the booking.",
    "We build wedding photographer websites with your portfolio in galleries, your reels and films playing on the page, packages with clear prices, and a date-check enquiry that lands on your WhatsApp. Already have a simple website? We will make it much better, and show you a free sample first.",
  ],
  whatsapp: "Hello Ideovent, I would like a website for my wedding photography studio. Please send me the options and a sample.",
  service: { name: "Wedding photographer website design", serviceType: "Website design", audience: "Wedding photographers and studios", description: "Websites for wedding photographers in Delhi and across India: portfolio galleries by category, reels and films, packages with prices, featured wedding stories, and date-check enquiries on WhatsApp." },
  includes: { heading: "What a wedding photographer website from us includes", intro: `${s.name} covers up to 5 pages; ${g.name} adds a page for each gallery and the enquiry form; a website bought outright is scoped with you.`, items: [
    { title: "Portfolio galleries by category", body: "Candid, traditional, haldi and mehndi, portraits and pre-wedding — your best frames in each gallery, with a full-screen view on tap. Only your real work, never stock passed off as yours." },
    { title: "Reels and films that play on the page", body: "Vertical reels in a swipeable row, muted autoplay as the visitor scrolls, tap to pause, with a mute button. Send us a reel and it shows here; highlight films sit beside them." },
    { title: "Packages with clear prices", body: "Each package with coverage hours, team size, what is delivered and the price, plus engagement and destination options and your booking terms." },
    { title: "Date-check enquiry on WhatsApp", body: "The couple picks their date, city and package; one tap opens WhatsApp with the enquiry typed out to your number. You reply and confirm the date yourself." },
    { title: "Featured wedding stories", body: "A few complete weddings told start to finish — getting ready, ceremony, portraits, reception — so couples see how a full day with you looks." },
    { title: "About you and your team", body: "Who shoots, cities you cover, how you work on the day, and real reviews only, with permission. Never invented." },
  ]},
  price: "both",
  steps: { heading: "How it works", items: STEPS_BOTH },
  faqs: { heading: "Questions about a wedding photographer website", items: [
    { id: "ww-cost", question: "How much does a wedding photographer website cost?", answer: `On a monthly plan, ${s.name} is ${monthlyLine(s)}, ${termLine(s)}, hosting and changes included. Bought outright, a photographer website is ${bandRange(ONE_TIME.website)}, fixed in writing after one call. Domain is extra either way, and GST is not applicable.` },
    { id: "ww-insta", question: "Our work is already on Instagram. Why a website?", answer: "Keep Instagram: it brings couples in. A website is where they see full galleries, compare packages with prices and check their date without waiting for a DM reply, and it shows on Google when someone searches for a wedding photographer near them." },
    { id: "ww-reels", question: "Can our reels and films play on the website?", answer: "Yes. Reels sit in a vertical row that autoplays muted as the visitor scrolls, with tap to pause and a mute button. Send us the reel or film link and we add it; your best work stays front and centre." },
    { id: "ww-photos", question: "Whose photos go on the sample?", answer: "The free sample uses clearly marked sample photos so you can judge the design. Your live website carries only your own work and your real reviews — nothing invented, nothing borrowed." },
  ]},
  related: { heading: "Keep reading", links: [
    { label: "Website on a monthly plan", href: "/websites/899-per-month" },
    { label: "Salon website", href: "/websites/salon" },
    { label: "Gym website", href: "/websites/gym" },
    { label: "Websites for every kind of business", href: "/websites" },
    { label: "All prices", href: "/pricing" },
  ]},
  closing: { heading: "Want to see a sample for your studio?", body: "Send us your studio's name, packages and best reel on WhatsApp. We send back a free sample homepage and what your site would cost, in writing. No advance to see the sample." },
};
