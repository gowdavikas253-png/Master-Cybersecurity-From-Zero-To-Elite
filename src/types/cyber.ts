export type AppView =
  | 'hub'
  | 'roadmaps'
  | 'domains'
  | 'mind-map'
  | 'vault'
  | 'cyber-range'
  | 'privacy';

export type RoadmapMode = 'elite' | 'beginner' | 'guide';

export type DomainSubTab = 'overview' | 'red-team' | 'blue-team' | 'dfir' | 'grc';

export type CareerTrackId = 'beginner' | 'red' | 'blue' | 'cloud' | 'appsec' | 'malware';
export type BeginnerTrackId = 'beginner' | 'soc' | 'pentest' | 'grc';

export interface EliteNodeDetail {
  id: string;
  phase: string;
  badge: string;
  badgeVariant: 'cyan' | 'emerald' | 'purple' | 'error';
  title: string;
  shortDesc: string;
  desc: string;
  tracks: CareerTrackId[];
  tools: string[];
  certs: { name: string; sub: string }[];
  labs: { name: string; target?: AppView }[];
}

export interface BeginnerNodeDetail {
  id: string;
  phase: string;
  badge: string;
  title: string;
  shortDesc: string;
  desc: string;
  why: string;
  tracks: BeginnerTrackId[];
  guides: { name: string }[];
  pitfall: string;
}

export interface RoleRoutineItem {
  time: string;
  text: string;
}

export interface RoleTrajectoryItem {
  period: string;
  pct: string;
  color: string;
  text: string;
}

export interface RoleProfile {
  id: string;
  code: string;
  domain: string;
  domainKey: 'red' | 'blue' | 'dfir' | 'grc';
  subIndex: string;
  subLabel: string;
  subTags: string;
  icon: string;
  shortDesc: string;
  medianBand: string;
  levelTag: string;
  title: string;
  desc: string;
  routine: RoleRoutineItem[];
  tools: string[];
  salary: {
    entry: string;
    mid: string;
    senior: string;
    principal: string;
  };
  certs: string[];
  trajectory: RoleTrajectoryItem[];
}

export type ResourceFilter = 'all' | 'free' | 'paid' | 'labs' | 'video' | 'docs';

export interface VaultResource {
  id: string;
  domain: 'red' | 'blue' | 'dfir' | 'grc';
  badge: string;
  badgeStyle: 'free' | 'paid' | 'enterprise';
  keiScore: string;
  title: string;
  desc: string;
  tags: string[];
  types: Exclude<ResourceFilter, 'all'>[];
  votes: number;
  ctaLabel: string;
  externalUrl: string;
  duration: string;
  prerequisites: string;
  syllabusModules: string[];
  targetView?: AppView;
}

export interface PractitionerReview {
  id: string;
  initials: string;
  initialsColor: string;
  handle: string;
  role: string;
  certBadge: string;
  certColor: string;
  quote: string;
  reviewed: string;
  kei: string;
}

export interface RealLabLink {
  label: string;
  platform: string;
  url: string;
  tier?: 'Free' | 'Freemium' | 'Open Source';
}

export interface PracticePlatform {
  id: string;
  name: string;
  badge: string;
  focus: string;
  description: string;
  url: string;
  primary?: boolean;
  cost: string;
}

export interface RangeScenario {
  id: string;
  category: 'red' | 'blue' | 'dfir' | 'cloud' | 'ot';
  badge: string;
  badgeStyle: 'error' | 'emerald' | 'cyan' | 'purple';
  title: string;
  desc: string;
  ip: string;
  difficulty: string;
  duration: string;
  mitre: string;
  imageUrl?: string;
  fallbackIcon: string;
  fallbackGradient: string;
  command: string;
  realLabs: RealLabLink[];
  availabilityNote?: string;
}

export interface ThreatAlert {
  id: string;
  time: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  source: string;
  node: string;
  mitre: string;
}

export interface TerminalEntry {
  id: string;
  type: 'command' | 'info' | 'success' | 'error' | 'warn' | 'cyan';
  text: string;
  timestamp?: string;
}
