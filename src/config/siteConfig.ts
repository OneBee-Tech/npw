/**
 * Site Configuration — Controls page visibility and navigation.
 * Toggle pages on/off without code changes. When a page is disabled:
 *   1. It's removed from the navbar
 *   2. Its route renders a 404
 *
 * This enables a phased rollout:
 *   Phase 1: Public pages only
 *   Phase 2: Enable donor dashboard
 *   Phase 3: Enable admin dashboard
 */

export const siteConfig = {
  /* ── Site Identity ─────────────────────────────── */
  name: "One Dollar. One Child. One Future.",
  shortName: "OneDollar",
  tagline: "Your small change builds schools, trains teachers, and empowers entire communities.",
  donationCTA: "Sponsor a Future",

  /* ── Page Visibility Flags ─────────────────────── */
  pages: {
    home: true,
    ourStory: true,
    sponsor: true,
    thankYou: true,         // accessible after donation
    impactReport: true,
    gratitudeWall: true,
    donorDashboard: false,  // Phase 2 — enable when donor auth is ready
    admin: false,           // Phase 3 — enable when admin auth is ready
    adminDonations: false,
    adminProjects: false,
  },

  /* ── Navigation Items (auto-filtered by page flags) ── */
  navItems: [
    { label: "Our Story", href: "/our-story", pageKey: "ourStory" },
    { label: "Collective Impact", href: "/impact-report", pageKey: "impactReport" },
    { label: "Gratitude Wall", href: "/gratitude-wall", pageKey: "gratitudeWall" },
  ],

  /* ── Donation Tiers (used on homepage + sponsor page) ── */
  donationTiers: [
    {
      id: "resource",
      name: "Resource Provider",
      amount: 15,
      frequency: "mo",
      description: "Provides books, pens, and shared learning materials for a classroom.",
      features: [],
      highlighted: false,
      cta: "Give Resources",
    },
    {
      id: "community",
      name: "Community Builder",
      amount: 30,
      frequency: "mo",
      description: "Supports infrastructure, clean water, and teacher salaries for a whole school.",
      features: [
        "Classroom Renovation",
        "Clean Water Access",
        "Teacher Training Programs",
        "Community Health Days",
      ],
      highlighted: true,
      cta: "Sponsor a Community",
      badge: "Most Impactful",
    },
    {
      id: "visionary",
      name: "Visionary Partner",
      amount: 100,
      frequency: "mo",
      description: "Fund major projects like new school blocks and computer labs.",
      features: [],
      highlighted: false,
      cta: "Become a Visionary",
    },
  ],

  /* ── Impact Stats (displayed on homepage) ── */
  impactStats: [
    { value: "10k+", label: "Children in School" },
    { value: "50", label: "New Classrooms" },
    { value: "120", label: "Teachers Trained" },
    { value: "15", label: "Communities Served" },
  ],

  /* ── Social Links ── */
  social: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
  },

  /* ── Footer Quick Links ── */
  footerLinks: [
    { label: "About Us", href: "/our-story" },
    { label: "Our Communities", href: "/impact-report" },
    { label: "Financial Reports", href: "/impact-report" },
    { label: "Contact", href: "#contact" },
  ],
};

/**
 * Helper: returns only the nav items whose pages are enabled.
 */
export function getActiveNavItems() {
  return siteConfig.navItems.filter(
    (item) => siteConfig.pages[item.pageKey as keyof typeof siteConfig.pages] !== false
  );
}

export type SiteConfig = typeof siteConfig;
