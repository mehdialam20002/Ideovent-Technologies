import { ONE_TIME, PLANS, bandRange, monthlyLine, termLine } from "../../../lib/pricing";
import { STEPS_BOTH } from "../shared";
import type { WebsitePage } from "../types";
const s = PLANS.starter; const g = PLANS.growth;
export const salon: WebsitePage = {
  id: "salon", path: "/websites/salon",
  crumbs: [{ name: "Websites", path: "/websites" }, { name: "Salon website", path: "/websites/salon" }],
  intro: [
    "Before a customer books, they look your salon up on their phone: services and prices, offers, timings, and photos of your work. If prices are only in a photo or a story that expired, they ask on DM, wait, and often book where the price was clear.",
    "We build salon websites with your services and price list, offers, timings and location, photos of your work, and a WhatsApp button on every page so a booking reaches your phone. Already have a simple website? We will make it much better, and show you a sample first.",
  ],
  whatsapp: "Hello Ideovent, I would like a website for my salon. Please send me the options and a sample.",
  service: { name: "Salon website design", serviceType: "Website design", audience: "Salons and beauty studios", description: "Websites for salons in Delhi and across India: services and price list, offers, timings, work photos, and booking requests on WhatsApp." },
  includes: { heading: "What a salon website from us includes", intro: `${s.name} covers up to 5 pages; ${g.name} adds a page for each service group and the booking form; a website bought outright is scoped with you.`, items: [
    { title: "Services with prices", body: "Hair, skin, makeup, bridal: each service with its price or starting price, so customers decide before they call." },
    { title: "Offers that stay current", body: "Your running offers with their last date. On a monthly plan, we update them for you." },
    { title: "Booking on WhatsApp", body: "One tap opens WhatsApp with the service and preferred time typed out to your number. You confirm the slot." },
    { title: "Photos of your work", body: "Real photos from your salon, organised by service, so new customers see the quality first." },
    { title: "Timings and location", body: "Opening hours, address with a map and landmark, and parking, on every page's footer." },
    { title: "Hindi as well as English", body: `On ${g.name}, a Hindi version of the site, with a switch at the top of every page.` },
  ]},
  price: "both",
  steps: { heading: "How it works", items: STEPS_BOTH },
  faqs: { heading: "Questions about a salon website", items: [
    { id: "ws-cost", question: "How much does a salon website cost?", answer: `On a monthly plan, ${s.name} is ${monthlyLine(s)}, ${termLine(s)}, hosting and changes included. Bought outright, a salon website is ${bandRange(ONE_TIME.website)}, fixed in writing after one call. Domain is extra either way, and GST is not applicable.` },
    { id: "ws-insta", question: "Our Instagram page is active. Do we still need a website?", answer: "Keep Instagram for your work photos. A website holds your full price list and offers in one place, and shows on Google when someone nearby searches for a salon. Customers check prices, then book on WhatsApp." },
    { id: "ws-booking", question: "Can customers book an appointment on the website?", answer: "Yes. The booking button opens WhatsApp with the service and time typed out, so it reaches your phone and you confirm. No app needed for the customer." },
    { id: "ws-kharcha", question: "Salon ki website banwane mein kitna kharcha aata hai?", answer: `Monthly plan par ${monthlyLine(s)}, ${termLine(s)}, hosting aur changes shaamil. Ek baar mein kharidni ho to ${bandRange(ONE_TIME.website)}, price ek call ke baad likhit mein fix. GST nahi lagta.` },
  ]},
  related: { heading: "Keep reading", links: [
    { label: "Website on a monthly plan", href: "/websites/899-per-month" },
    { label: "Gym website", href: "/websites/gym" },
    { label: "Dental clinic website", href: "/websites/dental-clinic" },
    { label: "Websites for every kind of business", href: "/websites" },
    { label: "All prices", href: "/pricing" },
  ]},
  closing: { heading: "Want to see a sample for your salon?", body: "Send us your salon's name on WhatsApp. We send back a sample and what your site would cost, in writing. If the website you have already works, we will tell you that instead." },
};
