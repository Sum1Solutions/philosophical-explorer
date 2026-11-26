import { traditions } from '../data/traditions';
export const views = ['timeline', 'traditions', 'compare', 'questions'] as const;
const knownIds = new Set(traditions.map(t => t.id));
export function readExplorerLocation(hash: string) {
  const [view, query = ''] = hash.replace(/^#/, '').split('?');
  const parsed = new URLSearchParams(query).get('traditions') || '';
  const selected = Array.from(new Set(parsed.split(',').filter(id => knownIds.has(id))));
  const index = views.indexOf(view as typeof views[number]);
  return { tab: index < 0 ? 1 : index, selected };
}
export function explorerHash(tab: number, selected: string[]) {
  const ids = Array.from(new Set(selected.filter(id => knownIds.has(id))));
  const query = new URLSearchParams();
  if (ids.length) query.set('traditions', ids.join(','));
  return `#${views[tab] || 'traditions'}${ids.length ? '?' + query.toString() : ''}`;
}
