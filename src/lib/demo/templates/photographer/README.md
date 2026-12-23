# Wedding photographer demo template (w1)

Demo template for wedding photographers and studios, built on the design system in `design.ts` and the notes in `docs/photographer-template.md`.

## Usage

```ts
import { createPhotographerDemo } from "./index";

const demo = createPhotographerDemo({
  studioName: "Example Studio",
  whatsapp: "910000000000",
  city: "Delhi",
});
```

`createPhotographerDemo` returns the w1 template filled with the studio's details: portfolio galleries by category, reels and films, packages, featured wedding stories, and a date-check enquiry that opens WhatsApp to the studio's number.

## Rules

- Sample photos, names, packages and reviews in a free sample must be clearly marked as sample content. A live website carries only the studio's own work and real reviews — nothing invented, nothing borrowed, and never stock passed off as the studio's work.
- Show real prices only. Do not invent package prices, discounts or availability.
- Premium look: ivory, maroon and gold palette from `design.ts`; adjacent sections never share a ground.
- Any Ideovent pricing shown comes from `src/lib/pricing.ts` — never hard-code a price that lives there.
- Reels autoplay muted only, with tap to pause and a visible mute button; respect visitors who prefer reduced motion.
- Send the sample link after a delay of about two hours, and show the owner the draft before anything goes live.

## Admin wiring

1. Register the photographer template in the admin demo-template list, pointing at `createPhotographerDemo` from this folder.
2. Add the studio fields the template needs (studio name, WhatsApp number, city, packages, gallery and reel links) to the admin demo form.
3. Mark every sample field as sample content in the admin preview, so nothing sample can be published as real.
4. Wire the date-check enquiry to open WhatsApp to the studio's own number, with the date, city and package prefilled.
5. Preview the demo as the owner will see it, check it on a phone, and only then send the sample link.
