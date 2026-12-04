import { buildLandingStats, type CatalogueCounts } from "./lib/stats";

export type { LandingStat, CatalogueCounts } from "./lib/stats";

/**
 * The figures the landing page shows under its hero, in display order,
 * each with a label that agrees with its number.
 */
export function landingStats(counts: CatalogueCounts) {
  return buildLandingStats(counts);
}
