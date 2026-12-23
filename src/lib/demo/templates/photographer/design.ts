/**
 * Wedding photographer demo template design system (researched Dec 2026).
 * See docs/photographer-template.md for the notes behind these tokens.
 */
export const PHOTOGRAPHER_DESIGN = {
  fonts: {
    display: "'Cormorant Garamond', 'Playfair Display', serif",
    body: "'Inter', sans-serif",
    maxTypefaces: 2,
    bodyMinPx: 16,
    bodyLineHeight: 1.6,
    italicAccentWords: true,
  },
  colors: {
    ivory: "#FAF6EF",
    cream: "#FDF5ED",
    maroon: "#5C1A24",
    oxblood: "#420000",
    gold: "#B08D4C",
    taupe: "#6B4A44",
    roseDust: "#D4BFB9",
    night: "#0F1015",
    ink: "#232323",
  },
  layout: {
    hero: "full-bleed",
    portfolio: "edge-to-edge-mobile",
    reels: "swipeable-row",
    sticky: "check-your-date",
    thumbReachNav: true,
    lazyGallery: true,
    // Adjacent sections never share a ground.
    sectionGrounds: ["ivory", "cream", "night", "ivory", "maroon", "cream"],
  },
  motion: {
    fadeUp: "gentle",
    reducedMotionOffSwitch: true,
    reelsAutoplay: "muted",
    reelsTapToPause: true,
    reelsMuteButton: true,
  },
  sectionOrder: [
    "nav",
    "hero",
    "statement",
    "featured-stories",
    "portfolio",
    "reels-films",
    "about",
    "services",
    "timeline",
    "packages",
    "love-notes",
    "process",
    "destinations",
    "faq",
    "date-check",
    "instagram",
    "footer",
  ],
} as const;

export type PhotographerDesign = typeof PHOTOGRAPHER_DESIGN;
