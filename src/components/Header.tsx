import { MouseEvent, useState } from 'react';
import { KATAKSH_LOGO_URL } from '../data/roadmapsData';
import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';
import { getViewHref } from '../utils/navigation';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }) => void;
  onOpenCommandPalette: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'hub', label: 'Cybersecurity Hub' },
  { id: 'roadmaps', label: 'Interactive Roadmaps' },
  { id: 'domains', label: 'Security Domains' },
  { id: 'mind-map', label: 'Role Mind-Map' },
  { id: 'vault', label: 'Resource Vault' },
  { id: 'cyber-range', label: 'Cyber Range' },
];

export function Header({
  activeView,
  onNavigate,
  onOpenCommandPalette,
  audioEnabled,
  onToggleAudio,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    view: AppView,
    closeMobile = false
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view);
      if (closeMobile) setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 h-20 border-b border-outline-variant/20 bg-surface-container-lowest/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-margin-mobile md:px-margin">
        {/* Brand */}
        <a
          href={getViewHref('hub')}
          onClick={(e) => handleLinkClick(e, 'hub', true)}
          className="group flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-primary-container/40 bg-surface-container-low shadow-[0_0_16px_rgba(0,243,255,0.2)] transition-transform group-hover:scale-105">
            <ResilientImage
              src={KATAKSH_LOGO_URL}
              alt="Kataksh Cybertech Logo"
              className="h-full w-full object-cover"
              fallbackIcon="shield_locked"
            />
          </div>
          <div>
            <div className="font-headline-sm text-base leading-none font-bold tracking-tight text-on-surface">
              KATAKSH <span className="text-primary-container">// CYBERTECH</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 font-label-xs text-label-xs text-secondary-fixed">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-secondary-container" />
              <span>SYS.ONLINE v4.2</span>
            </div>
          </div>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <a
                key={item.id}
                href={getViewHref(item.id)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`border-b-2 py-1 font-label-md text-label-md uppercase transition-colors ${
                  isActive
                    ? 'border-primary-container text-primary-container'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right HUD Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            className="hidden items-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-container-low px-3 py-1.5 font-label-xs text-label-xs text-on-surface-variant transition-colors hover:border-primary-container/60 hover:text-primary md:flex"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined select-none text-[15px] text-primary-container"
            >
              search
            </span>
            <span>CMD</span>
            <kbd className="rounded bg-surface-container-highest px-1.5 py-0.5 text-on-surface">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            title="Toggle Audio FX (Ctrl+M)"
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-label-xs text-label-xs transition-colors ${
              audioEnabled
                ? 'border-secondary-container/40 bg-secondary-container/10 text-secondary-fixed'
                : 'border-outline-variant/40 bg-surface-container-low text-outline'
            }`}
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              {audioEnabled ? 'volume_up' : 'volume_off'}
            </span>
            <span className="hidden sm:inline">{audioEnabled ? 'FX ON' : 'MUTED'}</span>
          </button>

          <div className="hidden items-center gap-2 rounded-full border border-error/30 bg-error-container/20 px-3 py-1.5 sm:flex">
            <span className="h-2 w-2 animate-ping rounded-full bg-error" />
            <span className="font-label-xs text-label-xs text-error">ELEVATED</span>
          </div>

          <a
            href={getViewHref('cyber-range')}
            onClick={(e) => handleLinkClick(e, 'cyber-range', true)}
            className="rounded-lg bg-primary-container px-4 py-2 font-label-md text-label-md font-bold text-on-primary-fixed uppercase shadow-[0_0_20px_rgba(0,243,255,0.28)] transition-all hover:bg-primary-fixed"
          >
            Access Terminal
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container-low text-on-surface xl:hidden"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-b border-outline-variant/30 bg-surface-container-low/95 px-4 py-4 backdrop-blur-xl xl:hidden"
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <a
                  key={item.id}
                  href={getViewHref(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id, true)}
                  className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left font-label-md text-label-md uppercase ${
                    isActive
                      ? 'border-primary-container/50 bg-primary-container/10 text-primary-container'
                      : 'border-outline-variant/20 bg-surface-container text-on-surface-variant'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                    chevron_right
                  </span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="flex items-center justify-between rounded-lg border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-label-md text-label-md text-primary uppercase sm:col-span-2"
            >
              <span>Open Quick Command Palette (Ctrl+K)</span>
              <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                search
              </span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
