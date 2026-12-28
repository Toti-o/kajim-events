export const site = {
  name: "Kajim Events LTD",
  shortName: "Kajim Events",
  tagline: "Your Event, Our Masterpiece",
  phone: "+254 719 366 693",
  phoneRaw: "254719366693",
  whatsapp: "https://wa.me/254719366693",
  email: "kajimevents@gmail.com",
  address: "Muthaiga North Rd, Nairobi, Kenya",
  addressShort: "Muthaiga North Rd, Nairobi",
  hours: "Open 24 hours",
  founder: "MC Jimmie Kajim",
  socials: {
    instagram: "https://www.instagram.com/kajim_events_limited/",
    facebook: "https://www.facebook.com/profile.php?id=61577691103863",
    tiktok: "https://www.tiktok.com/@kajimeventslimited",
    youtube: "https://www.youtube.com/@1on1withkajim",
  },
  rating: { score: 5.0, count: 20, source: "Google" },
  services: [
    { key: "podcast", slug: "podcast" },
    { key: "video", slug: "video" },
    { key: "photography", slug: "photography" },
    { key: "documentaries", slug: "documentaries" },
    { key: "corporate", slug: "corporate" },
    { key: "funeral", slug: "funeral" },
    { key: "music", slug: "music" },
    { key: "events", slug: "events" },
    { key: "sound", slug: "sound" },
    { key: "mc", slug: "mc" },
  ] as const,
};

export type ServiceKey = (typeof site.services)[number]["key"];