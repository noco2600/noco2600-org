// Site-wide settings, available in every template as `site.*`.
export default {
  title: "NoCo 2600",
  tagline: "Northern Colorado Security Community",
  description:
    "A community for security professionals and enthusiasts in northern Colorado, meeting monthly to share knowledge, tools, and research.",
  url: "https://noco2600.org",
  // TODO: replace with "https://noco2600.org"
  author: { name: "NoCo 2600" },

  // Seasonal page effects (assets/effects/). For each effect, `enabled` is:
  //   "auto" = on between `from` and `to` (MM-DD, inclusive, visitor's local date)
  //   true   = always on        false = always off
  // Test locally regardless of date: ?effect=snow,lights  ?effect=newyear  ?effect=none
  effects: {
    snow:    { enabled: "auto", from: "12-01", to: "12-28" },
    lights:  { enabled: "auto", from: "12-01", to: "12-28" },
    newyear: { enabled: "auto", from: "12-31", to: "01-01" },
  },

  discord_url: "https://discord.com/invite/ApgRfP2DHe",
};
