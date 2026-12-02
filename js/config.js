// Kadua site configuration. Edit this file only; no code changes needed.
// Leave a form URL empty ("") until the form exists, and the link on the page will
// show "opens here once connected" instead of a dead link.
window.KADUA = {
  lastChecked: "2026-10-25",        // date the Immediate Help numbers were last verified
  contactEmail: "",                 // public contact for privacy requests, e.g. "hello@example.ph"
  forms: {
    feedback: "",                   // report a wrong number, dead link, or missing group
    providerApply: "",              // licensed professionals applying to be listed
    productInterest: "",            // the two-question self-care product survey (Phase 2 demand)
    communityInterest: "",          // people who want to hear when groups open
    organizerApply: ""              // organizers who want their group listed
  },

  // Phase 2 (2026-12). Endpoints of the Cloudflare Worker in /worker. While these are empty,
  // the report form and the weekly-letter signup run in DEMO mode: they say so on screen and
  // send nothing. Paste the Worker URLs once the domain is on Cloudflare.
  endpoints: {
    subscribe: "",                  // e.g. "https://kadua.ph/api/subscribe"
    report: ""                      // e.g. "https://kadua.ph/api/report"
  },

  // Prices in pesos. Kit, journal, and listing match the feasibility study's financial model.
  // Guide and Plus prices are PROPOSED (2026-12-03) and must match the revised paper before the event.
  prices: {
    guide: 99,                      // one paid self-care guide, PDF and web
    plusMonthly: 149,               // Kadua Plus: every paid guide, plus one new guide a month
    plusYearly: 1490,               // Kadua Plus paid yearly: 10 months' price, so 2 months free (PROPOSED)
    supportMin: 50,                 // smallest "Support Kadua" amount; preset buttons below
    kasamaKit: 799,                 // Phase 2 physical kit (study Table: Kasama Kit)
    journal: 349,                   // Phase 2 guided journal
    listingYearly: 4990             // verified professional listing, per year
  },

  supportAmounts: [50, 100, 250, 500],

  // Payments are a DEMO until a real gateway is contracted. Keep this true for the event.
  paymentsDemo: true,

  // The installable app. apkUrl stays empty until the Android package is built on the domain.
  app: {
    apkUrl: ""
  },

  // Subscribe prompt: shown only to visitors who are clearly reading deeply.
  subscribePrompt: {
    pages: 4,                       // pages viewed (across visits) before it may show
    reads: 2,                       // guides or posts read to 75% before it may show
    readSeconds: 180,               // or this long actively reading one guide or post
    snoozeDays: 30                  // quiet period after "Not now"
  }
};
