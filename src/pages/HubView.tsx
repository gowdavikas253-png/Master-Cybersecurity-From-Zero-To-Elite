import { MouseEvent, useState } from 'react';
import { CyberShaderCanvas } from '../components/CyberShaderCanvas';
import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';
import { getViewHref } from '../utils/navigation';
import { soundEngine } from '../utils/soundEngine';

interface HubViewProps {
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }) => void;
}

const MINI_COMMANDS = [
  {
    cmd: 'nmap -sC -sV 10.240.12.10',
    output: 'PORT 88/tcp open kerberos-sec | PORT 389/tcp open ldap | AD Forest: CORP.LOCAL [VULNERABLE]',
  },
  {
    cmd: 'mitre-lookup T1558.003',
    output: 'Kerberoasting: Adversaries abuse valid Kerberos TGTs to request TGS service tickets with RC4 encryption.',
  },
  {
    cmd: 'suricata --rule-check T1071',
    output: 'ACTIVE RULE #2049102: Cobalt Strike Malleable Jitter < 4% Flagged on FIN-WS-09 -> C2 Block Armed.',
  },
];

export function HubView({ onNavigate }: HubViewProps) {
  const [selectedCmdIdx, setSelectedCmdIdx] = useState(0);

  const handleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    view: AppView,
    opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode },
    playSound = false
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      if (playSound) soundEngine.playCommandExecute();
      onNavigate(view, opts);
    }
  };

  return (
    <div className="relative">
      {/* HERO SECTION WITH WEBGL SHADER */}
      <section className="relative overflow-hidden border-b border-outline-variant/20 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <CyberShaderCanvas className="absolute inset-0 h-full w-full opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface-dim/35 via-surface-dim/60 to-background" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile md:px-margin">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-container/35 bg-surface-container-low/80 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 animate-ping rounded-full bg-primary-container" />
              <span className="font-label-xs text-label-xs tracking-widest text-primary-container uppercase">
                LIVE CYBER WARFARE MATRIX // TELEMETRY ACTIVE
              </span>
            </div>

            <h1 className="font-display-lg text-display-lg text-on-surface">
              Master Cybersecurity{' '}
              <span className="bg-gradient-to-r from-primary-container via-primary to-secondary-container bg-clip-text text-transparent">
                From Zero To Elite
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              An educational cybersecurity roadmap and resource hub uniting beginner zero-to-job
              pathways, 20 specialized security roles, domain guides, and verified real-lab links.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={getViewHref('roadmaps', { roadmapMode: 'elite' })}
                onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'elite' }, true)}
                className="flex items-center gap-2.5 rounded-lg bg-primary-container px-7 py-3.5 font-label-lg text-label-lg font-bold text-on-primary-fixed uppercase shadow-[0_0_28px_rgba(0,243,255,0.35)] transition-all hover:bg-primary-fixed"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[20px]">
                  route
                </span>
                <span>Explore Career Tracks</span>
              </a>

              <a
                href={getViewHref('cyber-range')}
                onClick={(e) => handleLink(e, 'cyber-range', undefined, true)}
                className="flex items-center gap-2.5 rounded-lg border border-secondary-container/50 bg-surface-container-low/85 px-7 py-3.5 font-label-lg text-label-lg font-bold text-secondary-fixed uppercase backdrop-blur-md transition-all hover:border-secondary-container hover:bg-secondary-container/15"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[20px]">
                  terminal
                </span>
                <span>Real Labs &amp; Demo</span>
              </a>

              <a
                href={getViewHref('roadmaps', { roadmapMode: 'guide' })}
                onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'guide' })}
                className="flex items-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-container-low/80 px-5 py-3.5 font-label-md text-label-md text-on-surface-variant uppercase backdrop-blur-md transition-colors hover:border-primary-container/50 hover:text-primary"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[18px]">
                  school
                </span>
                <span>Total Beginner? Start Here</span>
              </a>
            </div>
          </div>

          {/* 4 Live Telemetry Stat Cards */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'SPECIALIZATIONS',
                value: '20+',
                sub: 'Mapped Role Taxonomies',
                icon: 'account_tree',
                color: 'text-primary-container',
                border: 'border-primary-container/25',
                view: 'mind-map' as AppView,
              },
              {
                label: 'INTERACTIVE NODES',
                value: '124+',
                sub: 'L0–L3 Competency Paths',
                icon: 'hub',
                color: 'text-secondary-fixed',
                border: 'border-secondary-container/25',
                view: 'roadmaps' as AppView,
                opts: { roadmapMode: 'elite' as RoadmapMode },
              },
              {
                label: 'PRACTICE PATHS',
                value: '5',
                sub: 'Guided Real-Lab Directories',
                icon: 'dns',
                color: 'text-tertiary-container',
                border: 'border-tertiary-container/25',
                view: 'cyber-range' as AppView,
              },
              {
                label: 'LIVE CVE ALERTS',
                value: '1,402',
                sub: 'KEI™ Intelligence Stream',
                icon: 'warning',
                color: 'text-error',
                border: 'border-error/25',
                view: 'vault' as AppView,
              },
            ].map((stat) => (
              <a
                key={stat.label}
                href={getViewHref(stat.view, stat.opts)}
                onClick={(e) => handleLink(e, stat.view, stat.opts)}
                className={`group block rounded-xl border ${stat.border} bg-surface-container-low/85 p-5 text-left backdrop-blur-xl transition-all hover:-translate-y-1 hover:bg-surface-container`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-label-xs text-label-xs text-outline">{stat.label}</span>
                  <span
                    aria-hidden="true"
                    className={`material-symbols-outlined select-none text-[20px] ${stat.color}`}
                  >
                    {stat.icon}
                  </span>
                </div>
                <div className={`mt-2 font-headline-xl text-headline-xl ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="mt-1 flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                  <span>{stat.sub}</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined select-none text-[16px] text-outline transition-transform group-hover:translate-x-1"
                  >
                    arrow_forward
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3-TIER PROGRESSION TAXONOMY */}
      <section className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-label-xs text-label-xs text-primary-container uppercase">
              STRUCTURED COMPETENCY ENGINE
            </span>
            <h2 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
              Three-Tier Mastery Progression
            </h2>
          </div>
          <a
            href={getViewHref('roadmaps', { roadmapMode: 'beginner' })}
            onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'beginner' })}
            className="inline-flex items-center gap-2 font-label-md text-label-md text-secondary-fixed uppercase hover:underline"
          >
            <span>Open Beginner Roadmap</span>
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[
            {
              tier: '01 // FOUNDATIONAL ZERO',
              title: 'Zero-to-Job Readiness',
              desc: 'Start with zero coding or IT degree. Master IP networking, Linux Bash confidence, VirtualBox labs, and CompTIA Security+ fundamentals.',
              bullets: ['Plain-English Analogies', '13 Step-by-Step Milestones', 'Beginner GitHub Portfolio'],
              accent: 'border-secondary-container/30 hover:border-secondary-container/60',
              tagColor: 'text-secondary-fixed',
              mode: 'guide' as RoadmapMode,
              cta: 'Start Beginner Guide',
            },
            {
              tier: '02 // CORE PRACTITIONER',
              title: 'Junior SOC, Pentest & GRC',
              desc: 'Transition from generalist IT into specialized Tier-1 security roles. Practice OWASP Top 10, SIEM alert triage, and NIST 800-53 compliance.',
              bullets: ['6 Specialized Career Tracks', 'Interactive Node Checklist', 'Exportable Markdown Path'],
              accent: 'border-primary-container/30 hover:border-primary-container/60',
              tagColor: 'text-primary-container',
              mode: 'beginner' as RoadmapMode,
              cta: 'Explore Zero-to-Job Track',
            },
            {
              tier: '03 // WARFARE SPECIALIST',
              title: 'Adversary, DFIR & Architecture',
              desc: 'Architect Active Directory forest takeovers, custom indirect syscalls, Volatility RAM forensics, and executive FAIR risk governance.',
              bullets: ['L1–L3 Elite Curriculum', 'Binary & C2 Engineering', '20-Role Salary & Tooling'],
              accent: 'border-tertiary-container/30 hover:border-tertiary-container/60',
              tagColor: 'text-tertiary-container',
              mode: 'elite' as RoadmapMode,
              cta: 'Launch Elite Matrix',
            },
          ].map((card) => (
            <div
              key={card.tier}
              className={`flex flex-col justify-between rounded-xl border bg-surface-container-low p-6 transition-all ${card.accent}`}
            >
              <div>
                <div className={`font-label-xs text-label-xs ${card.tagColor}`}>{card.tier}</div>
                <h3 className="mt-2 font-headline-sm text-headline-sm text-on-surface">
                  {card.title}
                </h3>
                <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">{card.desc}</p>
                <ul className="mt-4 space-y-2 border-t border-outline-variant/20 pt-4">
                  {card.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 font-label-md text-label-md text-on-surface"
                    >
                      <span
                        aria-hidden="true"
                        className={`material-symbols-outlined select-none text-[16px] ${card.tagColor}`}
                      >
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={getViewHref('roadmaps', { roadmapMode: card.mode })}
                onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: card.mode })}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-container px-4 py-2.5 font-label-md text-label-md text-on-surface uppercase transition-colors hover:border-primary-container/50 hover:text-primary"
              >
                <span>{card.cta}</span>
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 6 CORE SECURITY PILLARS BENTO GRID */}
      <section className="border-y border-outline-variant/20 bg-surface-container-low/40 py-space-xl">
        <div className="mx-auto max-w-[1440px] px-margin-mobile md:px-margin">
          <div className="mb-8">
            <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
              MULTI-DOMAIN ARCHITECTURE
            </span>
            <h2 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
              Six Core Security Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Red Team Operations',
                code: 'OFFENSIVE // MITRE ATT&CK',
                icon: 'swords',
                accent: 'text-error border-error/25 hover:border-error/60',
                desc: '8-stage Kill Chain, interactive Enterprise ATT&CK matrix, DCSync / Chisel / SharpHound playbooks, and OSCP-to-OSEP trajectory.',
                view: 'domains' as AppView,
                opts: { domainSubTab: 'red-team' as DomainSubTab },
              },
              {
                title: 'Blue Team & SOC Defense',
                code: 'DEFENSIVE // DETECTION OPS',
                icon: 'shield',
                accent: 'text-primary-container border-primary-container/25 hover:border-primary-container/60',
                desc: '14-min MTTD telemetry sparklines, Sigma / Splunk SPL / YARA detection workbench, and interactive NIST SP 800-61r2 response pipeline.',
                view: 'domains' as AppView,
                opts: { domainSubTab: 'blue-team' as DomainSubTab },
              },
              {
                title: 'DFIR & Malware Lab',
                code: 'FORENSICS // RFC 3227',
                icon: 'biotech',
                accent: 'text-secondary-fixed border-secondary-container/25 hover:border-secondary-container/60',
                desc: 'Order of Volatility cascade, live Windows Prefetch / LNK / Shellbags / SRUM / USN artifact JSON extractor, and memory hunting.',
                view: 'domains' as AppView,
                opts: { domainSubTab: 'dfir' as DomainSubTab },
              },
              {
                title: 'GRC & Quantitative Risk',
                code: 'GOVERNANCE // FAIR + NIST 2.0',
                icon: 'policy',
                accent: 'text-tertiary-container border-tertiary-container/25 hover:border-tertiary-container/60',
                desc: 'Interactive 5x5 Likelihood vs Impact risk register, Monte Carlo loss exceedance curve, SOC 2 Type II readiness, and CIS v8 controls.',
                view: 'domains' as AppView,
                opts: { domainSubTab: 'grc' as DomainSubTab },
              },
              {
                title: '20-Role Taxonomy Mind-Map',
                code: 'CAREER INTELLIGENCE',
                icon: 'account_tree',
                accent: 'text-primary border-primary/25 hover:border-primary/60',
                desc: 'Interactive role topology spanning Red, Blue, DFIR, and GRC with daily routines, L3–Principal compensation bands, and radar balance.',
                view: 'mind-map' as AppView,
              },
              {
                title: 'KEI™ Resource Vault',
                code: 'CURATED TRAINING MATRIX',
                icon: 'database',
                accent: 'text-secondary-container border-secondary-container/25 hover:border-secondary-container/60',
                desc: '24+ vetted courses, labs, and frameworks ranked by Kataksh Efficiency Index with live search, upvotes, bookmarks, and ROI chart.',
                view: 'vault' as AppView,
              },
            ].map((pillar) => (
              <a
                key={pillar.title}
                href={getViewHref(pillar.view, pillar.opts)}
                onClick={(e) => handleLink(e, pillar.view, pillar.opts)}
                className={`group flex flex-col justify-between rounded-xl border bg-surface-container-low p-6 text-left transition-all hover:-translate-y-1 hover:bg-surface-container ${pillar.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-xs text-label-xs opacity-90">{pillar.code}</span>
                    <span aria-hidden="true" className="material-symbols-outlined select-none text-[24px]">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="mt-3 font-headline-sm text-headline-sm text-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 font-label-md text-label-md uppercase">
                  <span>Enter Module</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined select-none text-[16px] transition-transform group-hover:translate-x-1"
                  >
                    arrow_forward
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TERMINAL & THREAT RADAR SPLIT PREVIEW */}
      <section className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Terminal Preview */}
          <div className="rounded-xl border border-primary-container/30 bg-surface-container-lowest p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-error" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary-container" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary-container" />
                <span className="ml-2 font-label-md text-label-md text-on-surface">
                  TERMINAL PREVIEW (SIMULATED DEMO)
                </span>
              </div>
              <a
                href={getViewHref('cyber-range')}
                onClick={(e) => handleLink(e, 'cyber-range')}
                className="font-label-xs text-label-xs text-primary-container uppercase hover:underline"
              >
                Open Real Labs &amp; Demo →
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {MINI_COMMANDS.map((item, idx) => (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick();
                    setSelectedCmdIdx(idx);
                  }}
                  className={`rounded-md border px-3 py-1.5 font-code-md text-xs transition-colors ${
                    selectedCmdIdx === idx
                      ? 'border-primary-container bg-primary-container/15 text-primary-container'
                      : 'border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  $ {item.cmd.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-outline-variant/20 bg-background p-4 font-code-md text-code-md">
              <div className="text-secondary-fixed">
                operator@kataksh-range:~#{' '}
                <span className="text-on-surface">{MINI_COMMANDS[selectedCmdIdx].cmd}</span>
              </div>
              <div className="mt-2 text-primary-fixed">
                {MINI_COMMANDS[selectedCmdIdx].output}
              </div>
            </div>
          </div>

          {/* Radar Pulse Card */}
          <div className="flex flex-col justify-between rounded-xl border border-secondary-container/30 bg-surface-container-low p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-label-xs text-label-xs text-secondary-fixed">
                  DEFCON 3 // LIVE TELEMETRY RADAR
                </div>
                <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Enclave Threat Vector Pulse
                </h3>
              </div>
              <span className="rounded bg-error-container/30 px-2.5 py-1 font-label-xs text-label-xs text-error">
                4 ACTIVE SIGNALS
              </span>
            </div>

            <div className="my-4 flex items-center justify-center">
              <svg viewBox="0 0 220 220" className="h-44 w-44" aria-hidden="true">
                <circle cx="110" cy="110" r="95" fill="none" stroke="#3a494b" strokeWidth="1" />
                <circle cx="110" cy="110" r="65" fill="none" stroke="#3a494b" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="110" cy="110" r="35" fill="none" stroke="#00f3ff" strokeWidth="1" opacity="0.5" />
                <line x1="15" y1="110" x2="205" y2="110" stroke="#3a494b" strokeWidth="1" />
                <line x1="110" y1="15" x2="110" y2="205" stroke="#3a494b" strokeWidth="1" />
                <polygon
                  points="110,32 178,92 148,176 58,158 46,72"
                  fill="rgba(0,243,255,0.14)"
                  stroke="#00f3ff"
                  strokeWidth="2"
                />
                <circle cx="152" cy="70" r="5" fill="#ffb4ab" />
                <circle cx="66" cy="145" r="4" fill="#16ff9e" />
                <circle cx="110" cy="110" r="4" fill="#00f3ff" />
              </svg>
            </div>

            <a
              href={getViewHref('cyber-range')}
              onClick={(e) => handleLink(e, 'cyber-range')}
              className="block w-full rounded-lg bg-secondary-container px-4 py-3 text-center font-label-md text-label-md font-bold text-on-secondary-fixed uppercase transition-colors hover:bg-secondary-fixed"
            >
              Inspect Live Threat Stream
            </a>
          </div>
        </div>
      </section>

      {/* WAR ROOM CTA BANNER */}
      <section className="mx-auto max-w-[1440px] px-margin-mobile pb-space-xl md:px-margin">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary-container/35 bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-8 lg:flex-row lg:items-center">
          <div>
            <div className="font-label-xs text-label-xs text-primary-container">
              READY TO PRACTICE?
            </div>
            <h2 className="mt-2 font-headline-lg text-headline-lg text-on-surface">
              Explore Domain Playbooks &amp; Official Hands-On Labs
            </h2>
            <p className="mt-2 max-w-2xl font-body-md text-body-md text-on-surface-variant">
              Study forensic artifacts, model enterprise cyber risk, follow a zero-to-elite
              roadmap, or launch real hands-on labs on TryHackMe and PortSwigger Academy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={getViewHref('domains', { domainSubTab: 'overview' })}
              onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'overview' })}
              className="rounded-lg border border-outline-variant/50 bg-surface-container-high px-5 py-3 font-label-md text-label-md text-on-surface uppercase hover:border-primary-container"
            >
              Domain Deep-Dives
            </a>
            <a
              href={getViewHref('cyber-range')}
              onClick={(e) => handleLink(e, 'cyber-range')}
              className="rounded-lg bg-primary-container px-6 py-3 font-label-md text-label-md font-bold text-on-primary-fixed uppercase shadow-[0_0_24px_rgba(0,243,255,0.28)] hover:bg-primary-fixed"
            >
              Open Practice Labs &amp; Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
