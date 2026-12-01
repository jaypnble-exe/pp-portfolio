import type { MobileApp } from "@/lib/types";

// MAND/VCARD uses a raw device screenshot; OPIC's is cropped from its App Store listing,
// with the listing's drawn notch painted out so the mockup's island takes its place
// (swap in a raw device screenshot when available).
export const apps: MobileApp[] = [
  {
    slug: "mand-vcard",
    name: "MAND/VCARD",
    emoji: "📇",
    icon: "/screens/apps/icons/mand-vcard.jpg",
    category: "Business · Digital card",
    description: "Built the iOS and Android app and published it to both stores.",
    color: "#e0303a",
    color2: "#8f141b",
    screenshot: "/screens/apps/mand-vcard-home.jpg",
    screenshotHasStatusBar: true,
    platforms: "iOS · Android · Web",
    tech: ["React Native", "Expo", "Supabase"],
    appStore: "https://apps.apple.com/us/app/mand-vcard-digital-e-profile/id6755426020",
    playStore: "https://play.google.com/store/apps/details?id=com.mand.vcard",
    website: "https://mandvcard.com",
  },
  {
    slug: "opic",
    name: "OPIC",
    emoji: "🌙",
    icon: "/screens/apps/icons/opic.jpg",
    category: "Nightlife · Events",
    description: "I work on the live iOS app: mobile UI, venue and event features, integrations.",
    color: "#e64bd6",
    color2: "#7c3aed",
    screenshot: "/screens/apps/opic-home.jpg",
    screenshotHasStatusBar: true,
    platforms: "iOS",
    tech: ["React Native", "Expo"],
    appStore: "https://apps.apple.com/us/app/opic-nightlife-app/id6755415069",
    website: "https://opic-app.com",
  },
];
