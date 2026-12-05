/**
 * Site-wide settings. Anything in [square brackets] is a placeholder
 * waiting for real information from the artist — replace, don't invent.
 */
export const site = {
  name: "dexine",
  attribution: "art by Deniz Itak",
  artist: "Deniz Itak",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** Factual one-liner taken from the brand brief. */
  tagline: "dexine is the independent art label of artist Deniz Itak.",

  /** ISO currency used for every price in the catalogue. */
  currency: "GBP",
  locale: "en-GB",

  instagram: {
    handle: "[instagram-handle]",
    url: "https://instagram.com/", // ← replace with the real profile URL
  },
  contactEmail: "[hello@your-domain.com]",

  /**
   * false = enquiry mode: the product page shows "email us about this print"
   * (pre-filled with the print and size) instead of "add to bag", and the bag
   * is hidden. Flip to true to turn the cart + Stripe checkout back on.
   */
  sellingEnabled: false as boolean,
  /** Where print enquiries are sent. */
  enquiryEmail: "itakdeniz@gmail.com",

  /** Countries Stripe will accept a shipping address from. */
  shippingCountries: ["GB", "IE", "FR", "DE", "NL", "BE", "ES", "IT", "PT", "AT", "DK", "SE", "TR", "US", "CA"] as const,

  /**
   * Shipping options offered at checkout (smallest currency unit).
   * [Placeholder rates — confirm with your fulfilment partner.]
   */
  shippingRates: [
    { name: "Standard — tracked, tube or flat-pack", amount: 600, minDays: 3, maxDays: 7 },
    { name: "International — tracked", amount: 1800, minDays: 7, maxDays: 14 },
  ],
} as const;

/** Which paintings lead the homepage (slugs from artworks.ts). */
export const home = {
  hero: "painting-03",
  side: "painting-01",
};

/** Placeholder content for the About page. Every field is editable. */
export const about = {
  /** Homepage artist teaser (sits under the "hello, i'm deniz." heading). */
  intro: "An Istanbul-based artist exploring the human figure, movement, colour and the unexpected beauty of everyday moments.",
  /** Opening line beside the portrait on the About page. */
  aboutIntro: "I'm Deniz Itak, an Istanbul-based artist exploring the human figure, movement, colour and the unexpected beauty of everyday moments.",
  bio: [
    "My work explores the human figure, gestures, movement and the details of everyday life. I am drawn to expressive compositions, unexpected perspectives and bold colour combinations. Through painting, I enjoy transforming ordinary observations into something playful, personal and open to interpretation.",
    "DEXINE is an extension of this world, a space where my original artworks become prints and objects to live with and experience.",
  ],
  quote: "I paint what catches my eye, what stays in my mind, and everything in between.",
  based: "Istanbul, Turkiye",
  facts: [
    { label: "based in", value: "Istanbul, Turkiye" },
    { label: "works in", value: "acrylic / oil on canvas / paper" },
  ],
  /** Portrait used on the About page and the homepage artist teaser. */
  portrait: {
    src: "/about/deniz-studio.jpg",
    width: 2986,
    height: 3711,
    alt: "Deniz Itak sitting on the studio floor, surrounded by paintings, photographed through a fisheye lens.",
    kind: "portrait" as const,
  },
  /** The artist with an original painting. */
  withPaintings: {
    src: "/about/deniz-with-painting.jpg",
    width: 1979,
    height: 3518,
    alt: "Deniz Itak standing next to the painting of figures on a ladder, leaning against a white wall.",
    kind: "studio" as const,
  },
  /** Extra studio photographs. Empty slots are not shown; add `src`, `width`, `height` to publish one. */
  studio: [
    { alt: "Studio photograph 01", kind: "studio" as const },
    { alt: "Studio photograph 02", kind: "studio" as const },
  ] as { src?: string; width?: number; height?: number; alt: string; kind: "studio" }[],
};

/** Shipping & returns copy. [Placeholders — confirm policy before launch.] */
export const shippingInfo = {
  sections: [
    {
      title: "printing",
      body: "Every print is produced to order. [Confirm production time with your print partner — e.g. 3–5 working days.]",
    },
    {
      title: "shipping",
      body: "Prints are shipped rolled in a rigid tube or flat in a reinforced mailer, with tracking. Rates are shown at checkout.",
    },
    {
      title: "returns",
      body: "[State your returns policy here — e.g. 14 days from delivery for unframed prints in original condition. UK/EU consumer law applies.]",
    },
    {
      title: "damaged in transit",
      body: "[Explain how customers should report damage — e.g. email a photo within 48 hours and a replacement is sent.]",
    },
  ],
};
