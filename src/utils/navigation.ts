import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';

export interface RouteOptions {
  domainSubTab?: DomainSubTab;
  roadmapMode?: RoadmapMode;
}

export function getViewHref(view: AppView, opts?: RouteOptions): string {
  if (view === 'domains' && opts?.domainSubTab && opts.domainSubTab !== 'overview') {
    return `#domains/${opts.domainSubTab}`;
  }
  if (view === 'roadmaps' && opts?.roadmapMode && opts.roadmapMode !== 'elite') {
    return `#roadmaps/${opts.roadmapMode}`;
  }
  return `#${view}`;
}

export function parseHashRoute(hash: string): {
  view: AppView;
  domainSubTab?: DomainSubTab;
  roadmapMode?: RoadmapMode;
} {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === 'hub') {
    return { view: 'hub' };
  }
  if (cleaned === 'mind-map') return { view: 'mind-map' };
  if (cleaned === 'vault') return { view: 'vault' };
  if (cleaned === 'cyber-range') return { view: 'cyber-range' };
  if (cleaned === 'privacy' || cleaned === 'privacy-policy') return { view: 'privacy' };

  if (cleaned.startsWith('roadmaps')) {
    const sub = cleaned.split('/')[1] as RoadmapMode | undefined;
    if (sub === 'beginner' || sub === 'guide' || sub === 'elite') {
      return { view: 'roadmaps', roadmapMode: sub };
    }
    return { view: 'roadmaps', roadmapMode: 'elite' };
  }

  if (cleaned.startsWith('domains')) {
    const sub = cleaned.split('/')[1] as DomainSubTab | undefined;
    if (
      sub === 'overview' ||
      sub === 'red-team' ||
      sub === 'blue-team' ||
      sub === 'dfir' ||
      sub === 'grc'
    ) {
      return { view: 'domains', domainSubTab: sub };
    }
    return { view: 'domains', domainSubTab: 'overview' };
  }

  return { view: 'hub' };
}
