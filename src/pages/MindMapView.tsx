import { useMemo, useState } from 'react';
import { ROLE_DATABASE } from '../data/rolesData';
import { AppView, DomainSubTab } from '../types/cyber';
import { soundEngine } from '../utils/soundEngine';

interface MindMapViewProps {
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab }) => void;
  onNotify: (message: string, variant?: 'cyan' | 'emerald' | 'error') => void;
}

type DomainFilter = 'all' | 'red' | 'blue' | 'dfir' | 'grc';

const DOMAIN_META: {
  key: 'red' | 'blue' | 'dfir' | 'grc';
  title: string;
  subtitle: string;
  accent: string;
  border: string;
  badgeBg: string;
  subTab: DomainSubTab;
}[] = [
  {
    key: 'red',
    title: '01 // OFFENSIVE OPS [RED TEAM]',
    subtitle: 'Adversary Emulation, Web/API & AD Exploitation',
    accent: 'text-error',
    border: 'border-error/30',
    badgeBg: 'bg-error-container/25 text-error',
    subTab: 'red-team',
  },
  {
    key: 'blue',
    title: '02 // DEFENSIVE OPS [BLUE TEAM]',
    subtitle: 'SOC Triage, Detection Engineering & Architecture',
    accent: 'text-primary-container',
    border: 'border-primary-container/30',
    badgeBg: 'bg-primary-container/15 text-primary-container',
    subTab: 'blue-team',
  },
  {
    key: 'dfir',
    title: '03 // INCIDENT & FORENSICS [DFIR]',
    subtitle: 'Memory Acquisition, Reverse Engineering & Ransomware',
    accent: 'text-secondary-fixed',
    border: 'border-secondary-container/30',
    badgeBg: 'bg-secondary-container/15 text-secondary-fixed',
    subTab: 'dfir',
  },
  {
    key: 'grc',
    title: '04 // GOVERNANCE & RISK [GRC]',
    subtitle: 'Quantitative FAIR Risk, Compliance & AI Governance',
    accent: 'text-tertiary-container',
    border: 'border-tertiary-container/30',
    badgeBg: 'bg-tertiary-container/15 text-tertiary-fixed',
    subTab: 'grc',
  },
];

export function MindMapView({ onNavigate, onNotify }: MindMapViewProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<string>('red-1');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [compactMode, setCompactMode] = useState(false);

  const allRoles = useMemo(() => Object.values(ROLE_DATABASE), []);
  const selectedRole = ROLE_DATABASE[selectedRoleId] ?? allRoles[0];

  const handleExportJson = () => {
    const payload = JSON.stringify(allRoles, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kataksh-20-role-taxonomy.json';
    a.click();
    URL.revokeObjectURL(url);
    soundEngine.playSuccess();
    onNotify('Exported 20-Role Operational Taxonomy JSON.', 'emerald');
  };

  // Radar polygon points dynamically weighted by selected role domain
  const radarPolygon = useMemo(() => {
    const dk = selectedRole.domainKey;
    if (dk === 'red') return '130,30 205,98 155,180 80,165 62,88';
    if (dk === 'blue') return '130,45 190,82 195,168 100,192 55,102';
    if (dk === 'dfir') return '130,52 178,108 188,186 125,182 44,96';
    return '130,68 164,95 168,162 130,204 75,132';
  }, [selectedRole.domainKey]);

  return (
    <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
      {/* Header & Controls */}
      <div className="mb-8 flex flex-col justify-between gap-6 border-b border-outline-variant/20 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-label-xs text-label-xs text-tertiary-container uppercase">
            OPERATIONAL NEURAL TAXONOMY // 20 SPECIALIZATIONS
          </span>
          <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
            Cybersecurity Role Mind-Map
          </h1>
          <p className="mt-2 max-w-2xl font-body-md text-body-md text-on-surface-variant">
            Click any role across Red, Blue, DFIR, or GRC branches to inspect daily routines,
            enterprise compensation tiers, tooling stacks, and 6-month acceleration paths.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {(
            [
              { id: 'all', label: 'All Branches (20)' },
              { id: 'red', label: 'Red Team (5)' },
              { id: 'blue', label: 'Blue Team (5)' },
              { id: 'dfir', label: 'DFIR (5)' },
              { id: 'grc', label: 'GRC (5)' },
            ] as { id: DomainFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                setDomainFilter(f.id);
              }}
              className={`rounded-lg border px-3.5 py-2 font-label-xs text-label-xs uppercase transition-colors ${
                domainFilter === f.id
                  ? 'border-primary-container bg-primary-container/15 text-primary-container'
                  : 'border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {f.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCompactMode((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-lg border border-outline-variant/40 bg-surface-container px-3.5 py-2 font-label-xs text-label-xs text-on-surface uppercase hover:border-primary-container"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[15px]">
              {compactMode ? 'unfold_more' : 'unfold_less'}
            </span>
            <span>{compactMode ? 'Expanded View' : 'Compact View'}</span>
          </button>
        </div>
      </div>

      {/* Main Split: 4 Quadrants + Sticky Inspector */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {DOMAIN_META.filter((d) => domainFilter === 'all' || domainFilter === d.key).map(
            (dom) => {
              const roles = allRoles.filter((r) => r.domainKey === dom.key);
              return (
                <div
                  key={dom.key}
                  className={`rounded-2xl border ${dom.border} bg-surface-container-low p-5`}
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
                    <div>
                      <div className={`font-label-xs text-label-xs ${dom.accent}`}>{dom.title}</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        {dom.subtitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('domains', { domainSubTab: dom.subTab })}
                      className="font-label-xs text-label-xs text-primary-container uppercase hover:underline"
                    >
                      Open Domain War Room →
                    </button>
                  </div>

                  <div
                    className={`grid gap-3 ${
                      compactMode ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {roles.map((role) => {
                      const active = selectedRoleId === role.id;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playKeyClick();
                            setSelectedRoleId(role.id);
                          }}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            active
                              ? 'border-primary-container bg-surface-container shadow-[0_0_22px_rgba(0,243,255,0.2)]'
                              : 'border-outline-variant/25 bg-surface-container-lowest/80 hover:border-primary-container/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span aria-hidden="true" className={`material-symbols-outlined select-none text-[18px] ${dom.accent}`}>
                                {role.icon}
                              </span>
                              <span className="font-label-xs text-label-xs text-outline">
                                {role.subIndex}
                              </span>
                            </div>
                            <span
                              className={`rounded px-2 py-0.5 font-label-xs text-label-xs ${dom.badgeBg}`}
                            >
                              {role.medianBand}
                            </span>
                          </div>
                          <div className="mt-2 font-headline-sm text-base font-bold text-on-surface">
                            {role.subLabel}
                          </div>
                          {!compactMode && (
                            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                              {role.shortDesc}
                            </p>
                          )}
                          <div className="mt-2 font-label-xs text-label-xs text-primary-fixed">
                            {role.subTags}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Sticky Role Telemetry Inspector */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 rounded-2xl border border-primary-container/30 bg-surface-container-low p-6">
            <div className="border-b border-outline-variant/20 pb-4">
              <div className="flex items-center justify-between">
                <span className="font-label-xs text-label-xs text-primary-container">
                  {selectedRole.code}
                </span>
                <span className="rounded bg-surface-container-highest px-2 py-0.5 font-label-xs text-label-xs text-secondary-fixed">
                  {selectedRole.levelTag}
                </span>
              </div>
              <h2 className="mt-2 font-headline-sm text-headline-sm text-on-surface">
                {selectedRole.title}
              </h2>
              <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                {selectedRole.desc}
              </p>
            </div>

            {/* Compensation Grid */}
            <div>
              <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                US / Global Remote Compensation Bands
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: 'ENTRY L3', val: selectedRole.salary.entry },
                  { label: 'MID L4–5', val: selectedRole.salary.mid },
                  { label: 'SENIOR L6', val: selectedRole.salary.senior },
                  { label: 'PRINCIPAL', val: selectedRole.salary.principal },
                ].map((band) => (
                  <div
                    key={band.label}
                    className="rounded-lg border border-outline-variant/25 bg-surface-container p-2.5 text-center"
                  >
                    <div className="font-label-xs text-label-xs text-outline">{band.label}</div>
                    <div className="mt-1 font-headline-sm text-sm font-bold text-secondary-fixed">
                      {band.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Operational Routine */}
            <div>
              <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                Daily Operational Shift Telemetry
              </div>
              <div className="space-y-2">
                {selectedRole.routine.map((r) => (
                  <div
                    key={r.time}
                    className="flex gap-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest p-2.5"
                  >
                    <span className="shrink-0 font-code-md text-xs text-primary-container">
                      {r.time}
                    </span>
                    <span className="font-body-sm text-xs text-on-surface-variant">{r.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary Tooling + Certs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                  Active Toolstack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRole.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-outline-variant/30 bg-surface-container px-2 py-1 font-code-md text-xs text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                  Authority Certs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRole.certs.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-secondary-container/30 bg-secondary-container/10 px-2 py-1 font-label-xs text-label-xs text-secondary-fixed"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 6-Month Accelerator Trajectory */}
            <div>
              <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                6-Month Accelerator Trajectory
              </div>
              <div className="space-y-2.5">
                {selectedRole.trajectory.map((tr) => (
                  <div key={tr.period}>
                    <div className="flex justify-between font-label-xs text-label-xs">
                      <span className="text-on-surface">{tr.period}</span>
                      <span className="text-on-surface-variant">{tr.text}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
                      <div className={`h-full ${tr.color}`} style={{ width: tr.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prerequisite DAG + Dynamic Domain Capability Radar */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* DAG */}
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="font-label-xs text-label-xs text-primary-container">
                FOUNDATIONAL PREREQUISITE DAG
              </span>
              <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                Dependency Flow Into Specialized Domains
              </h3>
            </div>
          </div>
          <svg viewBox="0 0 640 210" className="w-full">
            <line x1="110" y1="105" x2="250" y2="55" stroke="#3a494b" strokeWidth="2" />
            <line x1="110" y1="105" x2="250" y2="155" stroke="#3a494b" strokeWidth="2" />
            <line x1="350" y1="55" x2="490" y2="45" stroke="#ffb4ab" strokeWidth="2" />
            <line x1="350" y1="55" x2="490" y2="95" stroke="#00f3ff" strokeWidth="2" />
            <line x1="350" y1="155" x2="490" y2="145" stroke="#16ff9e" strokeWidth="2" />
            <line x1="350" y1="155" x2="490" y2="188" stroke="#f1d1ff" strokeWidth="2" />

            <rect x="20" y="82" width="115" height="46" rx="8" fill="#1d2025" stroke="#00f3ff" />
            <text x="77" y="103" textAnchor="middle" fill="#e2e2ea" fontSize="11" fontFamily="JetBrains Mono">
              IT &amp; TCP/IP
            </text>
            <text x="77" y="118" textAnchor="middle" fill="#00f3ff" fontSize="9" fontFamily="JetBrains Mono">
              L0 BASELINE
            </text>

            <rect x="235" y="32" width="125" height="46" rx="8" fill="#1d2025" stroke="#16ff9e" />
            <text x="297" y="53" textAnchor="middle" fill="#e2e2ea" fontSize="11" fontFamily="JetBrains Mono">
              Linux + Auth
            </text>
            <text x="297" y="68" textAnchor="middle" fill="#16ff9e" fontSize="9" fontFamily="JetBrains Mono">
              TECHNICAL CORE
            </text>

            <rect x="235" y="132" width="125" height="46" rx="8" fill="#1d2025" stroke="#f1d1ff" />
            <text x="297" y="153" textAnchor="middle" fill="#e2e2ea" fontSize="11" fontFamily="JetBrains Mono">
              Risk &amp; Logs
            </text>
            <text x="297" y="168" textAnchor="middle" fill="#f1d1ff" fontSize="9" fontFamily="JetBrains Mono">
              OPS &amp; POLICY
            </text>

            <rect x="475" y="25" width="145" height="34" rx="6" fill="#282a30" stroke="#ffb4ab" />
            <text x="547" y="46" textAnchor="middle" fill="#ffb4ab" fontSize="11" fontFamily="JetBrains Mono">
              RED TEAM OPS
            </text>

            <rect x="475" y="75" width="145" height="34" rx="6" fill="#282a30" stroke="#00f3ff" />
            <text x="547" y="96" textAnchor="middle" fill="#00f3ff" fontSize="11" fontFamily="JetBrains Mono">
              BLUE TEAM / SOC
            </text>

            <rect x="475" y="125" width="145" height="34" rx="6" fill="#282a30" stroke="#16ff9e" />
            <text x="547" y="146" textAnchor="middle" fill="#16ff9e" fontSize="11" fontFamily="JetBrains Mono">
              DFIR &amp; MALWARE
            </text>

            <rect x="475" y="172" width="145" height="34" rx="6" fill="#282a30" stroke="#f1d1ff" />
            <text x="547" y="193" textAnchor="middle" fill="#f1d1ff" fontSize="11" fontFamily="JetBrains Mono">
              GRC GOVERNANCE
            </text>
          </svg>
        </div>

        {/* Dynamic Capability Radar */}
        <div className="flex flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6 lg:col-span-5">
          <div>
            <span className="font-label-xs text-label-xs text-secondary-fixed">
              DYNAMIC DOMAIN CAPABILITY RADAR
            </span>
            <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
              Profile: {selectedRole.domain}
            </h3>
          </div>

          <div className="my-2 flex justify-center">
            <svg viewBox="0 0 260 230" className="h-56 w-64">
              <circle cx="130" cy="115" r="85" fill="none" stroke="#3a494b" />
              <circle cx="130" cy="115" r="55" fill="none" stroke="#3a494b" strokeDasharray="3 3" />
              <circle cx="130" cy="115" r="25" fill="none" stroke="#3a494b" />
              <polygon
                points={radarPolygon}
                fill="rgba(0, 243, 255, 0.18)"
                stroke="#00f3ff"
                strokeWidth="2"
              />
              <text x="130" y="18" textAnchor="middle" fill="#e2e2ea" fontSize="10" fontFamily="JetBrains Mono">
                EXPLOITATION
              </text>
              <text x="225" y="102" textAnchor="middle" fill="#e2e2ea" fontSize="10" fontFamily="JetBrains Mono">
                DETECTION
              </text>
              <text x="195" y="205" textAnchor="middle" fill="#e2e2ea" fontSize="10" fontFamily="JetBrains Mono">
                FORENSICS
              </text>
              <text x="65" y="205" textAnchor="middle" fill="#e2e2ea" fontSize="10" fontFamily="JetBrains Mono">
                GOVERNANCE
              </text>
              <text x="34" y="102" textAnchor="middle" fill="#e2e2ea" fontSize="10" fontFamily="JetBrains Mono">
                SCRIPTING
              </text>
            </svg>
          </div>

          <button
            type="button"
            onClick={handleExportJson}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-primary-container/40 bg-primary-container/15 px-4 py-2.5 font-label-md text-label-md text-primary-container uppercase hover:bg-primary-container/25"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[18px]">download</span>
            <span>Export 20-Role Taxonomy JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
}
