import { useEffect, useMemo, useRef, useState } from 'react';
import { AppView, DomainSubTab, RoadmapMode } from '../types/cyber';

interface CommandItem {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  icon: string;
  accent: string;
  action: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: AppView, opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }) => void;
  onToggleAudio: () => void;
  audioEnabled: boolean;
}

export function CommandPaletteModal({
  open,
  onClose,
  onNavigate,
  onToggleAudio,
  audioEnabled,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-hub',
        label: 'Cybersecurity Hub (Command Overview)',
        category: 'NAVIGATION',
        icon: 'hub',
        accent: 'text-primary-container',
        action: () => onNavigate('hub'),
      },
      {
        id: 'nav-roadmaps-elite',
        label: 'Interactive Roadmaps — Mastery Track (L1–L3)',
        category: 'CAREER PATHS',
        icon: 'route',
        accent: 'text-primary-container',
        action: () => onNavigate('roadmaps', { roadmapMode: 'elite' }),
      },
      {
        id: 'nav-roadmaps-beginner',
        label: 'Interactive Roadmaps — Beginner Zero-to-Job',
        category: 'CAREER PATHS',
        icon: 'school',
        accent: 'text-secondary-fixed',
        action: () => onNavigate('roadmaps', { roadmapMode: 'beginner' }),
      },
      {
        id: 'nav-roadmaps-guide',
        label: "Beginner's Guide & Domain Analogies + FAQ",
        category: 'CAREER PATHS',
        icon: 'menu_book',
        accent: 'text-tertiary-container',
        action: () => onNavigate('roadmaps', { roadmapMode: 'guide' }),
      },
      {
        id: 'nav-domains-overview',
        label: 'Security Domains — Deep-Dive Matrix Overview',
        category: 'DOMAINS',
        icon: 'grid_view',
        accent: 'text-primary-container',
        action: () => onNavigate('domains', { domainSubTab: 'overview' }),
      },
      {
        id: 'nav-domains-red',
        label: 'Red Team — Adversary Emulation & MITRE ATT&CK',
        category: 'DOMAINS',
        icon: 'swords',
        accent: 'text-error',
        action: () => onNavigate('domains', { domainSubTab: 'red-team' }),
      },
      {
        id: 'nav-domains-blue',
        label: 'Blue Team — SOC Defense, Sigma & Threat Hunting',
        category: 'DOMAINS',
        icon: 'shield',
        accent: 'text-primary-container',
        action: () => onNavigate('domains', { domainSubTab: 'blue-team' }),
      },
      {
        id: 'nav-domains-dfir',
        label: 'DFIR — Digital Forensics & Artifact Parser Lab',
        category: 'DOMAINS',
        icon: 'biotech',
        accent: 'text-secondary-fixed',
        action: () => onNavigate('domains', { domainSubTab: 'dfir' }),
      },
      {
        id: 'nav-domains-grc',
        label: 'GRC — Governance, Risk Heat-Map & FAIR Matrix',
        category: 'DOMAINS',
        icon: 'policy',
        accent: 'text-tertiary-container',
        action: () => onNavigate('domains', { domainSubTab: 'grc' }),
      },
      {
        id: 'nav-mind-map',
        label: 'Operational Mind-Map — 20-Role Taxonomy',
        category: 'INTELLIGENCE',
        icon: 'account_tree',
        accent: 'text-tertiary-container',
        action: () => onNavigate('mind-map'),
      },
      {
        id: 'nav-vault',
        label: 'Resource Vault — KEI™ Efficiency Matrix',
        category: 'INTELLIGENCE',
        icon: 'database',
        accent: 'text-secondary-fixed',
        action: () => onNavigate('vault'),
      },
      {
        id: 'nav-range',
        label: 'Practice Labs & Simulated Demo Terminal',
        category: 'LAB DIRECTORY',
        shortcut: 'LABS',
        icon: 'terminal',
        accent: 'text-secondary-container',
        action: () => onNavigate('cyber-range'),
      },
      {
        id: 'nav-privacy',
        label: 'Privacy Policy & Educational Disclaimer',
        category: 'LEGAL & NOTICE',
        icon: 'gavel',
        accent: 'text-tertiary-container',
        action: () => onNavigate('privacy'),
      },
      {
        id: 'act-audio',
        label: audioEnabled ? 'Mute Tactical Audio Synthesizer' : 'Enable Tactical Audio Synthesizer',
        category: 'SYSTEM',
        shortcut: 'Ctrl+M',
        icon: audioEnabled ? 'volume_up' : 'volume_off',
        accent: 'text-primary',
        action: () => onToggleAudio(),
      },
    ],
    [audioEnabled, onNavigate, onToggleAudio]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-surface-container-lowest/80 px-4 pt-20 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-primary-container/35 bg-surface-container-low shadow-[0_0_50px_rgba(0,243,255,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-outline-variant/30 bg-surface-container px-4 py-3.5">
          <span aria-hidden="true" className="material-symbols-outlined select-none text-primary-container">terminal</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filtered.length > 0) {
                filtered[0].action();
                onClose();
              } else if (e.key === 'Escape') {
                onClose();
              }
            }}
            placeholder="Jump to domain, roadmap, mind-map role, or cyber range..."
            className="w-full bg-transparent font-code-md text-code-md text-on-surface placeholder-outline focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-outline-variant/40 bg-surface-container-highest px-2 py-0.5 font-label-xs text-label-xs text-on-surface-variant hover:text-on-surface"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-label-md text-label-md text-outline">
              No matching tactical routes found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left transition-colors hover:bg-surface-container-high"
                >
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className={`material-symbols-outlined select-none text-[20px] ${item.accent}`}>
                      {item.icon}
                    </span>
                    <div>
                      <div className="font-body-sm text-body-sm font-medium text-on-surface">
                        {item.label}
                      </div>
                      <div className="font-label-xs text-label-xs text-outline">{item.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.shortcut && (
                      <span className="rounded border border-outline-variant/40 bg-surface-container px-2 py-0.5 font-label-xs text-label-xs text-on-surface-variant">
                        {item.shortcut}
                      </span>
                    )}
                    <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px] text-outline">
                      arrow_forward
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/20 bg-surface-container-lowest px-4 py-2.5 font-label-xs text-label-xs text-outline">
          <div className="flex flex-wrap items-center gap-4">
            <span>
              <strong className="text-primary-container">Ctrl+K</strong> Command Palette
            </span>
            <span>
              <strong className="text-primary-container">Ctrl+M</strong> Toggle Audio
            </span>
            <span>
              <strong className="text-primary-container">Esc</strong> Close Palette
            </span>
          </div>
          <span className="text-secondary-fixed">KATAKSH // NAV_BUS</span>
        </div>
      </div>
    </div>
  );
}
