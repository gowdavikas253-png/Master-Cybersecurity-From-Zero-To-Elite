import { MouseEvent } from 'react';
import { DISCLAIMER_PARAGRAPHS, DISCLAIMER_TITLE } from '../data/disclaimer';
import { AppView } from '../types/cyber';
import { getViewHref } from '../utils/navigation';

interface PrivacyPolicyViewProps {
  onNavigate: (view: AppView) => void;
}

export function PrivacyPolicyView({ onNavigate }: PrivacyPolicyViewProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, view: AppView) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  return (
    <div className="mx-auto max-w-[1000px] px-margin-mobile py-space-xl md:px-margin">
      <div className="mb-8">
        <div className="font-label-xs text-label-xs text-primary-container uppercase">
          TRANSPARENCY // EDUCATIONAL &amp; PRIVACY NOTICE
        </div>
        <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
          Privacy Policy &amp; Educational Notice
        </h1>
        <p className="mt-3 font-body-md text-body-md text-on-surface-variant">
          Last updated: November 29, 2026 — Kataksh Cybertech is a static, browser-only
          educational roadmap and curated resource hub.
        </p>
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            1. What Data We Collect (None Sent to Any Server)
          </h2>
          <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">
            Kataksh Cybertech does not require user registration, accounts, or logins, and does not
            operate a backend user database or analytics tracking service. We do not collect names,
            email addresses, IP logs, or personal telemetry within the application.
          </p>
          <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
            To preserve optional UI preferences in your browser — such as roadmap node checklist
            progress, Resource Vault bookmarks/upvotes, and your acknowledgment of the Cyber Range
            disclaimer — the site uses standard browser{' '}
            <code className="rounded bg-surface-container px-1.5 py-0.5 font-code-md text-primary-container">
              localStorage
            </code>
            . That data never leaves your device and can be cleared anytime via your browser settings.
          </p>
        </section>

        <section className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            2. Educational &amp; AI-Generated Content Notice
          </h2>
          <div className="mt-3 space-y-2 font-body-sm text-body-sm text-on-surface-variant">
            {DISCLAIMER_PARAGRAPHS.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            3. No Real Environments or Credentials Stored
          </h2>
          <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">
            All terminal outputs, network topology diagrams, and IP addresses shown in the Cyber
            Range Demo are static educational illustrations. No real virtual machines, VPN tunnels,
            SSH keys, or user credentials are provisioned, executed, or stored by this site.
          </p>
        </section>

        <section className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            4. External Practice Platforms &amp; Third-Party Links
          </h2>
          <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">
            When you click external lab or course links (including TryHackMe, PortSwigger Web
            Security Academy, Hack The Box, OverTheWire, PentesterLab, PwnedLabs, GitHub, or CISA),
            you leave this static site and visit third-party platforms governed by their own privacy
            policies and terms of service.
          </p>
        </section>

        <section className="rounded-2xl border border-tertiary-container/30 bg-surface-container-low p-6">
          <div className="font-label-xs text-label-xs text-tertiary-container uppercase">
            SUMMARY // {DISCLAIMER_TITLE}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={getViewHref('cyber-range')}
              onClick={(e) => handleLink(e, 'cyber-range')}
              className="rounded-lg bg-primary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
            >
              Go to Practice Labs &amp; Demo
            </a>
            <a
              href={getViewHref('hub')}
              onClick={(e) => handleLink(e, 'hub')}
              className="rounded-lg border border-outline-variant/40 bg-surface-container px-4 py-2 font-label-xs text-label-xs text-on-surface uppercase hover:border-primary-container"
            >
              Return to Hub
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
