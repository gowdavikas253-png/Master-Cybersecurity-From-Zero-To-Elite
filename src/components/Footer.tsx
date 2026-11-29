import { MouseEvent } from 'react';
import { KATAKSH_LOGO_URL } from '../data/roadmapsData';
import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';
import { getViewHref } from '../utils/navigation';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    view: AppView,
    opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view, opts);
    }
  };

  return (
    <footer className="border-t border-outline-variant/20 bg-surface-container-lowest">
      {/* Live DEFCON Status Strip */}
      <div className="border-b border-outline-variant/15 bg-surface-container-low/70 py-3">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-margin-mobile md:px-margin">
          <div className="flex items-center gap-2 font-label-xs text-label-xs text-secondary-fixed">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-container" />
            <span>KATAKSH GLOBAL OPS // DEFCON 3 // HYPERVISOR ENCLAVE ONLINE</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-label-xs text-label-xs text-outline">
            <span>CVE-2025-21910 [MONITORED]</span>
            <span className="text-outline-variant">|</span>
            <span>MITRE ATT&amp;CK v16.1</span>
            <span className="text-outline-variant">|</span>
            <span>UPTIME 99.98%</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden rounded-lg border border-primary-container/40 bg-surface-container">
                <ResilientImage
                  src={KATAKSH_LOGO_URL}
                  alt="Kataksh Cybertech"
                  className="h-full w-full object-cover"
                  fallbackIcon="shield_locked"
                />
              </div>
              <div>
                <div className="font-headline-sm text-base font-bold text-on-surface">
                  KATAKSH CYBERTECH
                </div>
                <div className="font-label-xs text-label-xs text-primary-container">
                  UNIFIED ADVERSARY &amp; DEFENSE PORTAL
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md font-body-sm text-body-sm text-on-surface-variant">
              Engineering elite cybersecurity readiness from complete zero-knowledge foundations to
              adversary emulation, live forensic triage, and quantitative enterprise governance.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['ISO/IEC 27001', 'SOC 2 TYPE II', 'NIST CSF 2.0', 'MITRE ATT&CK'].map((badge) => (
                <span
                  key={badge}
                  className="rounded border border-outline-variant/30 bg-surface-container px-2.5 py-1 font-label-xs text-label-xs text-on-surface-variant"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Learning Tracks */}
          <div>
            <h4 className="mb-3 font-label-md text-label-md text-primary-container uppercase">
              Learning Tracks
            </h4>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href={getViewHref('roadmaps', { roadmapMode: 'elite' })}
                  onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'elite' })}
                  className="transition-colors hover:text-primary"
                >
                  Mastery Track (L1–L3)
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('roadmaps', { roadmapMode: 'beginner' })}
                  onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'beginner' })}
                  className="transition-colors hover:text-primary"
                >
                  Zero-to-First-Job Path
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('roadmaps', { roadmapMode: 'guide' })}
                  onClick={(e) => handleLink(e, 'roadmaps', { roadmapMode: 'guide' })}
                  className="transition-colors hover:text-primary"
                >
                  Beginner&apos;s Guide &amp; FAQ
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('mind-map')}
                  onClick={(e) => handleLink(e, 'mind-map')}
                  className="transition-colors hover:text-primary"
                >
                  20-Role Taxonomy Map
                </a>
              </li>
            </ul>
          </div>

          {/* Tactical Domains */}
          <div>
            <h4 className="mb-3 font-label-md text-label-md text-secondary-fixed uppercase">
              Tactical Domains
            </h4>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href={getViewHref('domains', { domainSubTab: 'red-team' })}
                  onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'red-team' })}
                  className="transition-colors hover:text-error"
                >
                  Red Team Operations
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('domains', { domainSubTab: 'blue-team' })}
                  onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'blue-team' })}
                  className="transition-colors hover:text-primary"
                >
                  Blue Team &amp; SOC Defense
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('domains', { domainSubTab: 'dfir' })}
                  onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'dfir' })}
                  className="transition-colors hover:text-secondary-fixed"
                >
                  DFIR &amp; Forensic Lab
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('domains', { domainSubTab: 'grc' })}
                  onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'grc' })}
                  className="transition-colors hover:text-tertiary-container"
                >
                  GRC &amp; Risk Matrix
                </a>
              </li>
            </ul>
          </div>

          {/* Operations & Labs */}
          <div>
            <h4 className="mb-3 font-label-md text-label-md text-tertiary-container uppercase">
              Operations &amp; Vault
            </h4>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href={getViewHref('cyber-range')}
                  onClick={(e) => handleLink(e, 'cyber-range')}
                  className="transition-colors hover:text-primary"
                >
                  Virtual Cyber Range
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('vault')}
                  onClick={(e) => handleLink(e, 'vault')}
                  className="transition-colors hover:text-primary"
                >
                  KEI™ Resource Vault
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('domains', { domainSubTab: 'overview' })}
                  onClick={(e) => handleLink(e, 'domains', { domainSubTab: 'overview' })}
                  className="transition-colors hover:text-primary"
                >
                  Domain Deep-Dive Matrix
                </a>
              </li>
              <li>
                <a
                  href={getViewHref('hub')}
                  onClick={(e) => handleLink(e, 'hub')}
                  className="transition-colors hover:text-primary"
                >
                  Command Center Overview
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-outline-variant/15 pt-6 font-label-xs text-label-xs text-outline sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} KATAKSH CYBERTECH // ALL OPERATIONAL TELEMETRY ISOLATED
          </div>
          <div className="flex items-center gap-4">
            <span>CTRL+K PALETTE</span>
            <span>CTRL+M AUDIO</span>
            <span className="text-primary-container">AES-256-GCM SESSION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
