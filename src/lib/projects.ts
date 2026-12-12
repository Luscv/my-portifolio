import type { CollectionEntry } from 'astro:content';

export function compareProjects(a: CollectionEntry<'projects'>, b: CollectionEntry<'projects'>) {
  // Keep the traffic dashboard last even when new projects are added.
  const traffic = 'tableau-visualization';
  return Number(a.id === traffic) - Number(b.id === traffic)
    || a.data.order - b.data.order
    || a.id.localeCompare(b.id);
}

type Tier = CollectionEntry<'projects'>['data']['tier'];
/** Weight of a project, heaviest first, with the design system's tier colours. */
export const tiers: Tier[] = ['legendary', 'epic', 'rare', 'uncommon', 'common'];
export const tierRank = (tier: Tier) => tiers.indexOf(tier);
export const tierColor: Record<Tier, string> = { legendary: 'var(--orange)', epic: 'var(--violet)', rare: 'var(--blue)', uncommon: 'var(--mint)', common: 'var(--grey)' };
export const trackLabel: Record<CollectionEntry<'projects'>['data']['track'], string> = { ai: 'AI', forecasting: 'Forecast', risk: 'Credit risk', statistics: 'Statistics', analytics: 'Analytics' };
