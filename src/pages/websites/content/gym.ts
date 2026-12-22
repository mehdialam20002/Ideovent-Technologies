import { ONE_TIME, PLANS, bandRange, monthlyLine, termLine } from "../../../lib/pricing";
import { STEPS_BOTH } from "../shared";
import type { WebsitePage } from "../types";
const s = PLANS.starter; const g = PLANS.growth;
export const gym: WebsitePage = {
  id: "gym", path: "/websites/gym",
  crumbs: [{ name: "Websites", path: "/websites" }, { name: "Gym website", path: "/websites/gym" }],
  intro: [
    "Before someone joins your gym, they check you on their phone: plans and fees, timings, trainers, and whether the place looks serious. If all they find is an Instagram page, they have to DM and wait, and many just try the gym that answered first.",
    "We build gym websites with your plans and fees, trainer profiles, timings and location, real photos of your floor, and a WhatsApp button on every page so a free trial request reaches your phone. Already have a simple website? We will make it much better, and show you a sample first.",
  ],
  whatsapp: "Hello Ideovent, I would like a website for my gym. Please send me the options and a sample.",
  service: { name: "Gym website design", serviceType: "Website design", audience: "Gyms and fitness studios", description: "Websites for gyms in Delhi and across India: membership plans and fees, trainer profiles, timings, trial booking on WhatsApp, and member transformations with permission." },
  includes: { heading: "What a gym website from us includes", intro: `${s.name} covers up to 5 pages; ${g.name} adds a page for each programme and the enquiry form; a website bought outright is scoped with you.`, items: [
    { title: "Plans and fees, clear", body: "Monthly, quarterly and yearly plans with what each includes, joining fee if any, and offers with their last date." },
    { title: "Trainers", body: "Each trainer's photo, speciality and experience, so members know who will train them." },
    { title: "Free trial on WhatsApp", body: "One tap opens WhatsApp with the trial request typed out to your number. You confirm the slot yourself." },
    { title: "Timings, location and photos", body: "Opening hours, address with a map, parking, and real photos of your equipment and floor." },
    { title: "Transformations and reviews", body: "Member results and reviews, only real ones and only with permission. Never invented." },
    { title: "Hindi as well as English", body: `On ${g.name}, a Hindi version of the site, with a switch at the top of every page.` },
  ]},
  price: "both",
  steps: { heading: "How it works", items: STEPS_BOTH },
  faqs: { heading: "Questions about a gym website", items: [
    { id: "wg-cost", question: "How much does a gym website cost?", answer: `On a monthly plan, ${s.name} is ${monthlyLine(s)}, ${termLine(s)}, hosting and changes included. Bought outright, a gym website is ${bandRange(ONE_TIME.website)}, fixed in writing after one call. Domain is extra either way, and GST is not applicable.` },
    { id: "wg-insta", question: "We already get enquiries on Instagram. Why a website?", answer: "Keep Instagram: it brings people in. A website is where they check your fees, trainers and timings before they message, and it shows on Google when someone searches for a gym near them. The two work together." },
    { id: "wg-trial", question: "Can people book a free trial on the website?", answer: "Yes. The trial button opens WhatsApp with the request typed out, so it reaches your phone and you confirm the time. No app, no login for the visitor." },
    { id: "wg-kharcha", question: "Gym ki website banwane mein kitna kharcha aata hai?", answer: `Monthly plan par ${monthlyLine(s)}, ${termLine(s)}, hosting aur changes shaamil. Ek baar mein kharidni ho to ${bandRange(ONE_TIME.website)}, price ek call ke baad likhit mein fix. GST nahi lagta.` },
  ]},
  related: { heading: "Keep reading", links: [
    { label: "Website on a monthly plan", href: "/websites/899-per-month" },
    { label: "Salon website", href: "/websites/salon" },
    { label: "Dental clinic website", href: "/websites/dental-clinic" },
    { label: "Websites for every kind of business", href: "/websites" },
    { label: "All prices", href: "/pricing" },
  ]},
  closing: { heading: "Want to see a sample for your gym?", body: "Send us your gym's name on WhatsApp. We send back a sample and what your site would cost, in writing. If the website you have already works, we will tell you that instead." },
};
