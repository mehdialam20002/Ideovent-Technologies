# Wedding photographer website template

Template notes for a wedding photographer / studio website and its free sample homepage.

## Sections

1. **Sticky navigation** — studio name, links to portfolio, films, packages and FAQs, and a clear date-check / WhatsApp action that stays visible while scrolling.
2. **Hero** — the studio's strongest real frame or film, who they shoot for, cities covered, and a date-check call to action.
3. **About** — who shoots, the team, how they work on the day, and cities covered. Real reviews only, with permission; never invented.
4. **Featured wedding stories** — a few complete weddings told start to finish: getting ready, ceremony, portraits and reception.
5. **Portfolio** — galleries by category (candid, traditional, haldi and mehndi, portraits, pre-wedding) with filters and a full-screen lightbox view on tap.
6. **Reels and films** — vertical reels in a swipeable row, muted autoplay as the visitor scrolls, tap to pause, and a mute button; highlight films beside them.
7. **Timeline** — how a wedding day with the studio runs, from getting ready to reception.
8. **Packages** — each package with coverage hours, team size, what is delivered and the price, plus engagement and destination options and booking terms.
9. **Process** — enquiry, date confirmation, booking, the day itself, and delivery.
10. **FAQs** — cost, booking, travel, delivery time, and what happens if the date changes.
11. **Date-check enquiry** — the couple picks their date, city and package; one tap opens WhatsApp with the enquiry typed out to the studio's number. The studio replies and confirms the date itself.
12. **Footer and sticky bar** — contact details, service areas and social links, with a sticky WhatsApp / date-check bar on mobile.

## Rules

- Sample photos, names, packages and reviews in a free sample must be clearly marked as sample content. A live website carries only the studio's own work and real reviews — nothing invented, nothing borrowed, and never stock passed off as the studio's work.
- Show real prices only. Do not invent package prices, discounts or availability.
- Premium look: ivory, maroon and gold palette, generous spacing, and photography given room to breathe.
- Any Ideovent pricing shown on the marketing page comes from `src/lib/pricing.ts` (`pricing.ts`) — never hard-code a price that lives there.
- Reels autoplay muted only, with tap to pause and a visible mute button; respect visitors who prefer reduced motion.
- Send the sample link after a delay of about two hours, and show the owner the draft before anything goes live.

Code: `src/lib/demo/templates/photographer/` (types, w1 template, createPhotographerDemo). Admin wiring steps are in its README.

## Design system (researched Dec 2026)
- Fonts: Cormorant Garamond / Playfair Display display serif + Inter body, two typefaces max, body >=16px, line-height 1.6, italic accent words.
- Colors: ivory #FAF6EF, cream #FDF5ED, maroon #5C1A24, oxblood #420000, gold #B08D4C, taupe #6B4A44, rose dust #D4BFB9, night #0F1015. Adjacent sections never share a ground.
- Sections added: statement line, services (Weddings/Engagements/Pre-wedding/Destination), love notes (real only), destinations, Instagram strip. Removed: generic stats/testimonial blocks (fake-proof risk).
- UX: sticky Check-your-date, thumb-reach nav, edge-to-edge mobile photos, lazy gallery, gentle fade-up, reduced-motion off switch. Tokens in src/lib/demo/templates/photographer/design.ts.
