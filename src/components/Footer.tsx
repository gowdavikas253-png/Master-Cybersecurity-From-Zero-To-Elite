import { MouseEvent, useState } from 'react';
import { DISCLAIMER_PARAGRAPHS, DISCLAIMER_TITLE } from '../data/disclaimer';
import { KATAKSH_LOGO_URL } from '../data/roadmapsData';
import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';
import { getViewHref } from '../utils/navigation';
import { DisclaimerModal } from './DisclaimerModal';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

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
      {/* Educational Status Strip */}
      <div className="border-b border-outline-variant/15 bg-surface-container-low/70 py-3">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-margin-mobile md:px-margin">
          <div className="flex items-center gap-2 font-label-xs text-label-xs text-secondary-fixed">
            <span className="h-2 w-2 rounded-full bg-secondary-container" />
            <span>KATAKSH CYBERTECH // EDUCATIONAL ROADMAP &amp; REAL LAB DIRECTORY</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-label-xs text-label-xs text-outline">
            <span>SIMULATED UI DEMOS ONLY</span>
            <span className="text-outline-variant">|</span>
            <span>MITRE ATT&amp;CK v16.1</span>
            <span className="text-outline-variant">|</span>
            <a
              href={getViewHref('privacy')}
              onClick={(e) => handleLink(e, 'privacy')}
              className="text-primary-container hover:underline"
            >
              PRIVACY POLICY
            </a>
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
                  CYBERSECURITY ROADMAPS &amp; PRACTICE HUB
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md font-body-sm text-body-sm text-on-surface-variant">
              Educational cybersecurity career roadmaps, domain guides, curated training vault,
              and links to official hands-on practice platforms.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['TRYHACKME', 'PORTSWIGGER ACADEMY', 'HACK THE BOX', 'NIST CSF 2.0'].map((badge) => (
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

          {/* Practice & Legal */}
          <div>
            <h4 className="mb-3 font-label-md text-label-md text-tertiary-container uppercase">
              Practice &amp; Legal
            </h4>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a
                  href={getViewHref('cyber-range')}
                  onClick={(e) => handleLink(e, 'cyber-range')}
                  className="transition-colors hover:text-primary"
                >
                  Real Practice Labs &amp; Demo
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
                  href={getViewHref('privacy')}
                  onClick={(e) => handleLink(e, 'privacy')}
                  className="transition-colors hover:text-primary"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setDisclaimerOpen(true)}
                  className="text-left transition-colors hover:text-tertiary-container"
                >
                  Educational Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Educational Purpose & AI-Generated Content Disclaimer Banner */}
        <div className="mt-8 rounded-xl border border-tertiary-container/30 bg-surface-container-low p-5">
          <div className="font-label-xs text-label-xs text-tertiary-container uppercase">
            {DISCLAIMER_TITLE}
          </div>
          <div className="mt-2 space-y-1 font-body-sm text-xs text-on-surface-variant">
            {DISCLAIMER_PARAGRAPHS.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-outline-variant/15 pt-6 font-label-xs text-label-xs text-outline sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} KATAKSH CYBERTECH // AI-GENERATED EDUCATIONAL RESOURCE
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={getViewHref('privacy')}
              onClick={(e) => handleLink(e, 'privacy')}
              className="text-primary-container hover:underline"
            >
              PRIVACY POLICY
            </a>
            <button
              type="button"
              onClick={() => setDisclaimerOpen(true)}
              className="text-tertiary-container uppercase hover:underline"
            >
              DISCLAIMER
            </button>
            <span>CTRL+K PALETTE</span>
            <span>CTRL+M AUDIO</span>
          </div>
        </div>
      </div>

      <DisclaimerModal
        open={disclaimerOpen}
        onAcknowledge={() => setDisclaimerOpen(false)}
        onClose={() => setDisclaimerOpen(false)}
      />
    </footer>
  );
}

