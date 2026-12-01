import type { HeroBeat } from "@/lib/types";
import { profile } from "./profile";

// Cards over the intro clip, timed to its first half: the turn, the glasses, the smile.
// Ranges must be in order and not overlap.
export const heroBeats: HeroBeat[] = [
  {
    value: profile.stats.apps,
    unit: "apps shipped",
    detail: "React Native, iOS and Android",
    side: "left",
    at: [0.08, 0.17],
  },
  {
    value: profile.stats.projects,
    unit: "projects delivered",
    detail: "Next.js and TypeScript",
    side: "right",
    at: [0.21, 0.31],
  },
  {
    value: profile.stats.years,
    unit: "years building",
    detail: `${profile.stats.rating} average rating`,
    side: "left",
    at: [0.35, 0.45],
  },
];
