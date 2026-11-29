import { useState } from 'react';
import {
  DETECTION_RULES,
  FORENSIC_ARTIFACTS,
  MITRE_TACTICS,
  RED_TEAM_SNIPPETS,
  RISK_DATABASE,
} from '../data/domainsData';
import { AppView, DomainSubTab } from '../types/cyber';
import { soundEngine } from '../utils/soundEngine';

interface DomainsViewProps {
  subTab: DomainSubTab;
  onSubTabChange: (tab: DomainSubTab) => void;
  onNavigate: (view: AppView) => void;
  onNotify: (message: string, variant?: 'cyan' | 'emerald' | 'error') => void;
}

const SUB_TABS: { id: DomainSubTab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview Matrix', icon: 'grid_view' },
  { id: 'red-team', label: 'Red Team Ops', icon: 'swords' },
  { id: 'blue-team', label: 'Blue Team & SOC', icon: 'shield' },
  { id: 'dfir', label: 'DFIR Forensic Lab', icon: 'biotech' },
  { id: 'grc', label: 'GRC & Risk Matrix', icon: 'policy' },
];

export function DomainsView({
  subTab,
  onSubTabChange,
  onNavigate,
  onNotify,
}: DomainsViewProps) {
  // Overview quick focus
  const [overviewFocus, setOverviewFocus] = useState<'red' | 'blue' | 'dfir' | 'grc'>('red');

  // Red Team interactive state
  const [selectedMitre, setSelectedMitre] = useState<{ tactic: string; technique: string } | null>(
    null
  );

  // Blue Team interactive state
  const [activeRuleId, setActiveRuleId] = useState<'pth' | 'cs' | 'lolbins'>('pth');
  const [activeRuleFormat, setActiveRuleFormat] = useState<'sigma' | 'splunk' | 'yara'>('sigma');
  const [irPhaseIdx, setIrPhaseIdx] = useState<number>(2);

  // DFIR interactive state
  const [activeArtifactId, setActiveArtifactId] = useState<
    'prefetch' | 'lnk' | 'shellbags' | 'srum' | 'usn'
  >('prefetch');

  // GRC interactive state
  const [selectedRiskKey, setSelectedRiskKey] = useState<'R1' | 'R2' | 'R3'>('R1');

  const activeRule = DETECTION_RULES[activeRuleId];
  const activeArtifact = FORENSIC_ARTIFACTS[activeArtifactId];
  const activeRisk = RISK_DATABASE[selectedRiskKey];

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback silently
    }
    soundEngine.playSuccess();
    onNotify(`Copied ${label} to clipboard.`, 'emerald');
  };

  const irSteps = [
    { step: '01 PREPARATION', desc: 'Baseline Sysmon XML & telemetry retention verified.' },
    { step: '02 IDENTIFICATION', desc: 'Alert correlated on host FIN-WS-09 via Event 4624.' },
    { step: '03 CONTAINMENT', desc: 'Host quarantined via EDR network ring-fencing.' },
    { step: '04 ERADICATION', desc: 'Scheduled task & beacon payload purged from memory.' },
    { step: '05 RECOVERY', desc: 'KRBTGT rotated twice; production restored from WORM.' },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
      {/* Header + 5 Domain Tabs */}
      <div className="mb-8 flex flex-col justify-between gap-6 border-b border-outline-variant/20 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-label-xs text-label-xs text-primary-container uppercase">
            TACTICAL WAR ROOMS // MULTI-DISCIPLINE DEEP DIVE
          </span>
          <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
            Security Domains &amp; War Rooms
          </h1>
          <p className="mt-2 max-w-2xl font-body-md text-body-md text-on-surface-variant">
            Inspect live MITRE ATT&amp;CK mappings, author Sigma/Splunk/YARA rules, parse Windows
            forensic artifacts, and quantify residual exposure with FAIR modeling.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-outline-variant/30 bg-surface-container-low p-1.5">
          {SUB_TABS.map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.playKeyClick();
                  onSubTabChange(t.id);
                }}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 font-label-md text-label-md transition-all ${
                  active
                    ? 'bg-primary-container font-bold text-on-primary-fixed shadow-[0_0_16px_rgba(0,243,255,0.28)]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[17px]">{t.icon}</span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: OVERVIEW MATRIX */}
      {subTab === 'overview' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                key: 'red' as const,
                title: 'Red Team (Offense)',
                stat: 'T1558 / AD CS',
                color: 'text-error border-error/40',
                subTab: 'red-team' as DomainSubTab,
              },
              {
                key: 'blue' as const,
                title: 'Blue Team (Defense)',
                stat: '14m MTTD // 1,420 Rules',
                color: 'text-primary-container border-primary-container/40',
                subTab: 'blue-team' as DomainSubTab,
              },
              {
                key: 'dfir' as const,
                title: 'DFIR & Forensics',
                stat: 'RFC 3227 Volatility',
                color: 'text-secondary-fixed border-secondary-container/40',
                subTab: 'dfir' as DomainSubTab,
              },
              {
                key: 'grc' as const,
                title: 'GRC & Risk Matrix',
                stat: 'NIST 2.0 + FAIR VaR',
                color: 'text-tertiary-fixed border-tertiary-container/40',
                subTab: 'grc' as DomainSubTab,
              },
            ].map((item) => (
              <div
                key={item.key}
                onClick={() => setOverviewFocus(item.key)}
                className={`cursor-pointer rounded-xl border bg-surface-container-low p-5 transition-all ${
                  overviewFocus === item.key
                    ? `${item.color} bg-surface-container`
                    : 'border-outline-variant/25 hover:border-outline'
                }`}
              >
                <div className="font-label-xs text-label-xs text-outline uppercase">
                  PILLAR // {item.key.toUpperCase()}
                </div>
                <h3 className="mt-2 font-headline-sm text-headline-sm text-on-surface">
                  {item.title}
                </h3>
                <div className={`mt-1 font-code-md text-xs ${item.color.split(' ')[0]}`}>
                  {item.stat}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSubTabChange(item.subTab);
                  }}
                  className="mt-4 inline-flex items-center gap-1 font-label-xs text-label-xs text-primary-container uppercase hover:underline"
                >
                  <span>Open Deep-Dive</span>
                  <span aria-hidden="true" className="material-symbols-outlined select-none text-[14px]">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              {
                title: 'Red Team — Adversary Simulation Deliverables',
                deliverables: [
                  'Full-scope Attack Path Graph & Executive Risk Brief',
                  'Proof-of-Concept Exploit Chains & Custom C2 Telemetry',
                  'Purple Team Replay Workshop & Sigma Remediation Rules',
                ],
                comp: '$135k – $245k USD Median Band',
                target: 'red-team' as DomainSubTab,
                accent: 'border-error/30 text-error',
              },
              {
                title: 'Blue Team — SOC & Detection Engineering',
                deliverables: [
                  'Automated Sigma/Splunk Detections mapped to ATT&CK',
                  'SOAR Host Containment Playbooks (<45m MTTC)',
                  'Continuous Threat Hunting Hypotheses & Telemetry Audits',
                ],
                comp: '$115k – $210k USD Median Band',
                target: 'blue-team' as DomainSubTab,
                accent: 'border-primary-container/30 text-primary-container',
              },
              {
                title: 'DFIR — Forensic Triage & Malware Dissection',
                deliverables: [
                  'RAM Volatility 3 Extraction & IOC YARA Signatures',
                  'Master Timeline Reconstruction (MFT / USN / Prefetch)',
                  'Root-Cause Patient-Zero Report & Legal Chain of Custody',
                ],
                comp: '$140k – $235k USD Median Band',
                target: 'dfir' as DomainSubTab,
                accent: 'border-secondary-container/30 text-secondary-fixed',
              },
              {
                title: 'GRC — Quantitative Risk & Audit Readiness',
                deliverables: [
                  'FAIR Monte Carlo Annualized Loss Exposure Reports',
                  'Continuous SOC 2 Type II & ISO 27001 Evidence Pipelines',
                  'Board-Level Cyber Risk Appetite & TPRM Governance',
                ],
                comp: '$125k – $220k USD Median Band',
                target: 'grc' as DomainSubTab,
                accent: 'border-tertiary-container/30 text-tertiary-fixed',
              },
            ].map((spec) => (
              <div
                key={spec.title}
                className={`flex flex-col justify-between rounded-2xl border bg-surface-container-low p-6 ${spec.accent.split(' ')[0]}`}
              >
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">{spec.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {spec.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 font-body-sm text-body-sm text-on-surface-variant"
                      >
                        <span
                          aria-hidden="true"
                          className={`material-symbols-outlined select-none mt-0.5 text-[16px] ${spec.accent.split(' ')[1]}`}
                        >
                          check_circle
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-outline-variant/20 pt-4">
                  <span className="font-label-xs text-label-xs text-secondary-fixed">
                    {spec.comp}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSubTabChange(spec.target)}
                    className="rounded-lg border border-outline-variant/40 bg-surface-container px-3.5 py-1.5 font-label-xs text-label-xs text-on-surface uppercase hover:border-primary-container"
                  >
                    Enter War Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: RED TEAM */}
      {subTab === 'red-team' && (
        <div className="space-y-10">
          {/* 8-Stage Kill Chain */}
          <div className="rounded-2xl border border-error/30 bg-surface-container-low p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-label-xs text-label-xs text-error uppercase">
                ADVERSARY EMULATION // 8-STAGE KILL CHAIN TRAJECTORY
              </span>
              <button
                type="button"
                onClick={() => onNavigate('cyber-range')}
                className="font-label-xs text-label-xs text-primary-container uppercase hover:underline"
              >
                Emulate In Range →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[
                '01 Recon',
                '02 Weaponize',
                '03 Delivery',
                '04 Exploit',
                '05 Persist',
                '06 Privilege',
                '07 Lateral',
                '08 Exfiltrate',
              ].map((stage, idx) => (
                <div
                  key={stage}
                  className="rounded-lg border border-error/25 bg-surface-container p-3 text-center"
                >
                  <div className="font-label-xs text-label-xs text-error">STAGE 0{idx + 1}</div>
                  <div className="mt-1 font-body-sm text-xs font-semibold text-on-surface">
                    {stage.slice(3)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive MITRE ATT&CK Enterprise Navigator */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-label-xs text-label-xs text-primary-container">
                  INTERACTIVE MITRE ATT&amp;CK® ENTERPRISE MATRIX
                </span>
                <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Select Any Technique Cell To Inspect Red-Blue Telemetry
                </h2>
              </div>
              {selectedMitre && (
                <button
                  type="button"
                  onClick={() => setSelectedMitre(null)}
                  className="rounded border border-outline-variant/40 bg-surface-container px-3 py-1 font-label-xs text-label-xs text-on-surface-variant hover:text-on-surface"
                >
                  Reset Selection
                </button>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto pb-3">
              {MITRE_TACTICS.map((col) => (
                <div
                  key={col.code}
                  className="min-w-[155px] shrink-0 rounded-xl border border-outline-variant/25 bg-surface-container-lowest p-3"
                >
                  <div className="border-b border-outline-variant/20 pb-2">
                    <div className="font-label-xs text-label-xs text-primary-container">
                      {col.code}
                    </div>
                    <div className="font-body-sm text-xs font-bold text-on-surface">{col.name}</div>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {col.techniques.map((tech) => {
                      const active = selectedMitre?.technique === tech;
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => {
                            soundEngine.playKeyClick();
                            setSelectedMitre({ tactic: col.name, technique: tech });
                          }}
                          className={`w-full rounded border px-2 py-1.5 text-left font-code-md text-[11px] transition-colors ${
                            active
                              ? 'border-error bg-error-container/35 text-error'
                              : col.highlight === 'error'
                                ? 'border-error/25 bg-error-container/10 text-on-surface hover:border-error'
                                : col.highlight === 'emerald'
                                  ? 'border-secondary-container/25 bg-secondary-container/10 text-on-surface hover:border-secondary-container'
                                  : 'border-outline-variant/20 bg-surface-container text-on-surface-variant hover:border-primary-container/50 hover:text-on-surface'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {selectedMitre && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-error/35 bg-error-container/15 p-4">
                <div>
                  <div className="font-label-xs text-label-xs text-error">
                    ACTIVE TECHNIQUE // {selectedMitre.tactic.toUpperCase()}
                  </div>
                  <div className="mt-1 font-headline-sm text-base font-bold text-on-surface">
                    {selectedMitre.technique}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('cyber-range')}
                  className="rounded-lg bg-error-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-error-container uppercase hover:opacity-90"
                >
                  Simulate In Cyber Range
                </button>
              </div>
            )}
          </div>

          {/* 4 Copyable Red Team Snippets */}
          <div>
            <h2 className="mb-4 font-headline-sm text-headline-sm text-on-surface">
              Tactical Execution Playbooks (Authorized Ranges Only)
            </h2>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {RED_TEAM_SNIPPETS.map((snip) => (
                <div
                  key={snip.id}
                  className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-5"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${snip.dotColor}`} />
                      <span className={`font-label-xs text-label-xs ${snip.titleColor}`}>
                        {snip.title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(snip.code, snip.id.toUpperCase())}
                      className="flex items-center gap-1 rounded border border-outline-variant/40 bg-surface-container px-2.5 py-1 font-label-xs text-label-xs text-on-surface hover:border-primary-container"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined select-none text-[14px]">content_copy</span>
                      <span>Copy</span>
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto font-code-md text-xs text-primary">
                    {snip.code}
                  </pre>
                  <div className="mt-3 rounded bg-surface-container p-2.5 font-code-md text-[11px] text-secondary-fixed">
                    {snip.output}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BLUE TEAM & SOC */}
      {subTab === 'blue-team' && (
        <div className="space-y-10">
          {/* Telemetry Quad */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'MEAN TIME TO DETECT', value: '14 MINS', sub: '-28% vs Q3 Baseline', color: 'text-primary-container' },
              { label: 'MEAN TIME TO CONTAIN', value: '<45 MINS', sub: 'SOAR Ring-Fence Active', color: 'text-secondary-fixed' },
              { label: 'ACTIVE DETECTION RULES', value: '1,420', sub: 'Sigma + Splunk + YARA', color: 'text-tertiary-fixed' },
              { label: 'ADVERSARY DWELL TIME', value: '0 DAYS', sub: 'Zero Uncontained Pivots', color: 'text-primary' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-primary-container/25 bg-surface-container-low p-5"
              >
                <div className="font-label-xs text-label-xs text-outline">{kpi.label}</div>
                <div className={`mt-2 font-headline-xl text-headline-xl ${kpi.color}`}>
                  {kpi.value}
                </div>
                <div className="mt-1 font-body-sm text-xs text-on-surface-variant">{kpi.sub}</div>
              </div>
            ))}
          </div>

          {/* Interactive Detection Engineering Workbench */}
          <div className="rounded-2xl border border-primary-container/30 bg-surface-container-low p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
              <div>
                <span className="font-label-xs text-label-xs text-primary-container">
                  DETECTION ENGINEERING WORKBENCH
                </span>
                <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Live Rule Translator: Sigma / Splunk SPL / YARA
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(activeRule[activeRuleFormat], `${activeRule.file}`)}
                className="flex items-center gap-1.5 rounded-lg bg-primary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">content_copy</span>
                <span>Copy {activeRuleFormat.toUpperCase()} Rule</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-4">
                {(Object.keys(DETECTION_RULES) as ('pth' | 'cs' | 'lolbins')[]).map((ruleKey) => {
                  const rule = DETECTION_RULES[ruleKey];
                  const active = activeRuleId === ruleKey;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playKeyClick();
                        setActiveRuleId(ruleKey);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                        active
                          ? 'border-primary-container bg-surface-container'
                          : 'border-outline-variant/25 bg-surface-container-lowest hover:border-outline'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="material-symbols-outlined select-none text-primary-container">
                          {rule.icon}
                        </span>
                        <div>
                          <div className="font-body-sm text-sm font-bold text-on-surface">
                            {rule.label}
                          </div>
                          <div className="font-label-xs text-label-xs text-outline">
                            MITRE {rule.mitre}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 font-label-xs text-label-xs ${
                          rule.severity === 'CRITICAL'
                            ? 'bg-error-container/30 text-error'
                            : 'bg-primary-container/15 text-primary-container'
                        }`}
                      >
                        {rule.severity}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-outline-variant/25 bg-surface-container-lowest p-4 lg:col-span-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
                  <span className="font-code-md text-xs text-secondary-fixed">{activeRule.file}</span>
                  <div className="flex gap-1.5">
                    {(['sigma', 'splunk', 'yara'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => {
                          soundEngine.playKeyClick();
                          setActiveRuleFormat(fmt);
                        }}
                        className={`rounded px-3 py-1 font-label-xs text-label-xs uppercase ${
                          activeRuleFormat === fmt
                            ? 'bg-primary-container font-bold text-on-primary-fixed'
                            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>
                <pre className="max-h-72 overflow-auto font-code-md text-xs leading-relaxed text-primary">
                  {activeRule[activeRuleFormat]}
                </pre>
              </div>
            </div>
          </div>

          {/* 5-Stage NIST SP 800-61r2 IR Pipeline */}
          <div className="rounded-2xl border border-secondary-container/30 bg-surface-container-low p-6">
            <div className="mb-4">
              <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
                NIST SP 800-61r2 INCIDENT RESPONSE LIFECYCLE
              </span>
              <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                Click Any Phase To Advance Active Triage Simulation
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
              {irSteps.map((s, idx) => {
                const reached = idx <= irPhaseIdx;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      soundEngine.playCommandExecute();
                      setIrPhaseIdx(idx);
                    }}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      idx === irPhaseIdx
                        ? 'border-secondary-container bg-secondary-container/15 shadow-[0_0_20px_rgba(22,255,158,0.2)]'
                        : reached
                          ? 'border-secondary-container/40 bg-surface-container'
                          : 'border-outline-variant/25 bg-surface-container-lowest opacity-70'
                    }`}
                  >
                    <div className="font-label-xs text-label-xs text-secondary-fixed">{s.step}</div>
                    <p className="mt-2 font-body-sm text-xs text-on-surface-variant">{s.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: DFIR FORENSIC LAB */}
      {subTab === 'dfir' && (
        <div className="space-y-10">
          {/* RFC 3227 Order of Volatility */}
          <div className="rounded-2xl border border-secondary-container/30 bg-surface-container-low p-6">
            <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
              RFC 3227 // ORDER OF VOLATILITY ACQUISITION CASCADE
            </span>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
              {[
                '01 CPU Registers & Cache',
                '02 Physical RAM (WinPmem)',
                '03 Active Network Sockets',
                '04 NTFS Disk Image ($MFT)',
                '05 Immutable WORM Archive',
              ].map((tier, idx) => (
                <div
                  key={tier}
                  className="rounded-xl border border-secondary-container/25 bg-surface-container p-4"
                >
                  <div className="font-label-xs text-label-xs text-primary-container">
                    PRIORITY {idx + 1}
                  </div>
                  <div className="mt-1 font-body-sm text-sm font-bold text-on-surface">
                    {tier.slice(3)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Windows Forensic Artifact Parser */}
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20 pb-4">
              <div>
                <span className="font-label-xs text-label-xs text-secondary-fixed">
                  FORENSIC WORKBENCH // ARTIFACT EXTRACTOR
                </span>
                <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Live Windows Host Evidence Parser
                </h2>
              </div>
              <span className="rounded border border-secondary-container/40 bg-secondary-container/15 px-3 py-1 font-label-xs text-label-xs text-secondary-fixed">
                {activeArtifact.status}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-4">
                {(Object.keys(FORENSIC_ARTIFACTS) as ('prefetch' | 'lnk' | 'shellbags' | 'srum' | 'usn')[]).map(
                  (artKey) => {
                    const art = FORENSIC_ARTIFACTS[artKey];
                    const active = activeArtifactId === artKey;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playKeyClick();
                          setActiveArtifactId(artKey);
                        }}
                        className={`w-full rounded-xl border p-4 text-left transition-all ${
                          active
                            ? 'border-secondary-container bg-surface-container'
                            : 'border-outline-variant/25 bg-surface-container-lowest hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-body-sm text-sm font-bold text-on-surface">
                            {art.label}
                          </span>
                          <span className="font-label-xs text-label-xs text-secondary-fixed">
                            {art.tag}
                          </span>
                        </div>
                        <p className="mt-1 font-body-sm text-xs text-on-surface-variant">
                          {art.desc}
                        </p>
                      </button>
                    );
                  }
                )}
              </div>

              <div className="rounded-xl border border-outline-variant/25 bg-surface-container-lowest p-5 lg:col-span-8">
                <div className="mb-3 rounded bg-surface-container p-2.5 font-code-md text-xs text-primary-container">
                  $ {activeArtifact.command}
                </div>
                <div className="space-y-1.5 font-code-md text-xs">
                  <div className="text-outline">{'{'}</div>
                  {activeArtifact.jsonFields.map((field) => (
                    <div key={field.key} className="pl-4">
                      <span className="text-primary">&quot;{field.key}&quot;</span>:{' '}
                      <span className={field.color ?? 'text-on-surface'}>{field.value}</span>,
                    </div>
                  ))}
                  <div className="text-outline">{'}'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: GRC & RISK MATRIX */}
      {subTab === 'grc' && (
        <div className="space-y-10">
          {/* 4 Governance KPIs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'NIST CSF 2.0 POSTURE', value: '98.4%', color: 'text-secondary-fixed' },
              { label: 'SOC 2 TYPE II CONTROLS', value: '100%', color: 'text-primary-container' },
              { label: 'TPRM CRITICAL OPEN', value: '0 OPEN', color: 'text-secondary-container' },
              { label: 'FAIR P90 ANNUALIZED VaR', value: '$410K', color: 'text-tertiary-fixed' },
            ].map((k) => (
              <div
                key={k.label}
                className="rounded-xl border border-tertiary-container/25 bg-surface-container-low p-5"
              >
                <div className="font-label-xs text-label-xs text-outline">{k.label}</div>
                <div className={`mt-2 font-headline-xl text-headline-xl ${k.color}`}>{k.value}</div>
              </div>
            ))}
          </div>

          {/* Interactive 5x5 Risk Matrix + Inspector */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="font-label-xs text-label-xs text-tertiary-container">
                    INTERACTIVE 5×5 LIKELIHOOD VS. IMPACT MATRIX
                  </span>
                  <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                    Click Any Risk Register Pin (R1 / R2 / R3)
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 25 }).map((_, idx) => {
                  const row = Math.floor(idx / 5); // 0=high impact, 4=low impact
                  const col = idx % 5; // 0=low likelihood, 4=high likelihood
                  const score = (5 - row) * (col + 1);
                  const pin: 'R1' | 'R2' | 'R3' | null =
                    idx === 4 ? 'R1' : idx === 8 ? 'R2' : idx === 12 ? 'R3' : null;
                  const cellColor =
                    score >= 16
                      ? 'bg-error-container/35 border-error/40'
                      : score >= 9
                        ? 'bg-tertiary-container/15 border-tertiary-container/30'
                        : 'bg-secondary-container/10 border-secondary-container/25';

                  return (
                    <div
                      key={idx}
                      className={`flex h-14 items-center justify-center rounded-lg border ${cellColor}`}
                    >
                      {pin ? (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playKeyClick();
                            setSelectedRiskKey(pin);
                          }}
                          className={`rounded-md px-2.5 py-1 font-label-xs text-label-xs font-bold transition-transform ${
                            selectedRiskKey === pin
                              ? 'scale-110 bg-primary-container text-on-primary-fixed shadow-[0_0_16px_rgba(0,243,255,0.4)]'
                              : 'bg-surface-container-highest text-on-surface hover:scale-105'
                          }`}
                        >
                          #{pin}
                        </button>
                      ) : (
                        <span className="font-label-xs text-[10px] text-outline/60">{score}</span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex justify-between font-label-xs text-label-xs text-outline">
                <span>LOW LIKELIHOOD</span>
                <span>CRITICAL LIKELIHOOD →</span>
              </div>
            </div>

            {/* Risk Inspector Panel */}
            <div className="rounded-2xl border border-tertiary-container/30 bg-surface-container-low p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                <span className="font-label-xs text-label-xs text-primary-container">
                  {activeRisk.badge}
                </span>
                <span className="rounded bg-error-container/30 px-2.5 py-0.5 font-label-xs text-label-xs text-error">
                  {activeRisk.severity}
                </span>
              </div>

              <h3 className="mt-4 font-headline-sm text-headline-sm text-on-surface">
                {activeRisk.title}
              </h3>
              <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                {activeRisk.desc}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-outline-variant/25 bg-surface-container p-3">
                  <div className="font-label-xs text-label-xs text-outline">INHERENT LOSS</div>
                  <div className="mt-1 font-headline-sm text-sm font-bold text-error">
                    {activeRisk.inherent}
                  </div>
                </div>
                <div className="rounded-lg border border-outline-variant/25 bg-surface-container p-3">
                  <div className="font-label-xs text-label-xs text-outline">RESIDUAL LOSS</div>
                  <div className="mt-1 font-headline-sm text-sm font-bold text-secondary-fixed">
                    {activeRisk.residual}
                  </div>
                </div>
                <div className="rounded-lg border border-outline-variant/25 bg-surface-container p-3">
                  <div className="font-label-xs text-label-xs text-outline">MITIGATION</div>
                  <div className="mt-1 font-headline-sm text-sm font-bold text-primary-container">
                    {activeRisk.efficacy}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 font-label-xs text-label-xs text-outline uppercase">
                  Enforced Compensating Controls
                </div>
                <ul className="space-y-2">
                  {activeRisk.controls.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-2 rounded-lg border border-outline-variant/20 bg-surface-container-lowest px-3 py-2 font-body-sm text-xs text-on-surface"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px] text-secondary-fixed">
                        verified_user
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const summary = `Kataksh GRC Board Brief // ${activeRisk.badge}: ${activeRisk.title}\nInherent: ${activeRisk.inherent} -> Residual: ${activeRisk.residual} (${activeRisk.efficacy})`;
                  handleCopy(summary, 'FAIR Board Risk Summary');
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-tertiary-container px-4 py-2.5 font-label-md text-label-md font-bold text-on-tertiary uppercase hover:opacity-90"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[18px]">summarize</span>
                <span>Copy Executive Board Deck Brief</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
