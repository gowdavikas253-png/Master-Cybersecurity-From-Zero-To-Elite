import { FormEvent, useMemo, useState } from 'react';
import { INITIAL_REVIEWS, KEI_VECTORS, VAULT_RESOURCES } from '../data/vaultData';
import { AppView, PractitionerReview, ResourceFilter, VaultResource } from '../types/cyber';
import { getViewHref } from '../utils/navigation';
import { soundEngine } from '../utils/soundEngine';

interface VaultViewProps {
  onNavigate: (view: AppView) => void;
  onNotify: (message: string, variant?: 'cyan' | 'emerald' | 'error') => void;
}

const FILTERS: { id: ResourceFilter | 'saved'; label: string }[] = [
  { id: 'all', label: 'All Resources' },
  { id: 'free', label: '100% Free' },
  { id: 'paid', label: 'Paid / Enterprise' },
  { id: 'labs', label: 'Labs & CTFs' },
  { id: 'video', label: 'Video Masterclasses' },
  { id: 'docs', label: 'Official Docs' },
  { id: 'saved', label: 'Saved Bookmarks' },
];

export function VaultView({ onNavigate, onNotify }: VaultViewProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<ResourceFilter | 'saved'>('all');
  const [votes, setVotes] = useState<Record<string, number>>(() =>
    Object.fromEntries(VAULT_RESOURCES.map((r) => [r.id, r.votes]))
  );
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [activeSyllabus, setActiveSyllabus] = useState<VaultResource | null>(null);

  const [reviews, setReviews] = useState<PractitionerReview[]>(INITIAL_REVIEWS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newHandle, setNewHandle] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newResource, setNewResource] = useState('');
  const [newQuote, setNewQuote] = useState('');

  const filteredResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VAULT_RESOURCES.filter((res) => {
      if (filter === 'saved' && !savedIds[res.id]) return false;
      if (filter !== 'all' && filter !== 'saved' && !res.types.includes(filter)) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.desc.toLowerCase().includes(q) ||
        res.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, savedIds, search]);

  const savedCount = useMemo(
    () => Object.values(savedIds).filter(Boolean).length,
    [savedIds]
  );

  const toggleVote = (res: VaultResource) => {
    soundEngine.playKeyClick();
    const already = Boolean(upvotedIds[res.id]);
    setUpvotedIds((prev) => ({ ...prev, [res.id]: !already }));
    setVotes((prev) => ({
      ...prev,
      [res.id]: (prev[res.id] ?? res.votes) + (already ? -1 : 1),
    }));
  };

  const toggleSave = (res: VaultResource) => {
    soundEngine.playCommandExecute();
    const next = !savedIds[res.id];
    setSavedIds((prev) => ({ ...prev, [res.id]: next }));
    onNotify(
      next ? `Bookmarked "${res.title}" to Vault.` : `Removed "${res.title}" from Bookmarks.`,
      next ? 'emerald' : 'cyan'
    );
  };

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newHandle.trim() || !newQuote.trim()) {
      soundEngine.playError();
      onNotify('Provide an operator handle and review quote before submitting.', 'error');
      return;
    }
    const initials = newHandle
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 2)
      .toUpperCase() || 'OP';
    const created: PractitionerReview = {
      id: `rev-${Date.now()}`,
      initials,
      initialsColor: 'text-primary-container',
      handle: newHandle.startsWith('@') ? newHandle.trim() : `@${newHandle.trim()}`,
      role: newRole.trim() || 'Cybersecurity Practitioner',
      certBadge: 'VERIFIED FIELD LOG',
      certColor: 'text-secondary-fixed',
      quote: `"${newQuote.trim()}"`,
      reviewed: newResource.trim() || 'Kataksh Vault Resource',
      kei: '9.6',
    };
    setReviews((prev) => [created, ...prev]);
    setNewHandle('');
    setNewRole('');
    setNewResource('');
    setNewQuote('');
    setReviewModalOpen(false);
    soundEngine.playSuccess();
    onNotify('Published field review to Practitioner Intelligence Grid.', 'emerald');
  };

  const domains: { key: 'red' | 'blue' | 'dfir' | 'grc'; label: string; color: string }[] = [
    { key: 'red', label: '01 // OFFENSIVE & RED TEAM VAULT', color: 'text-error' },
    { key: 'blue', label: '02 // BLUE TEAM & SOC DEFENSE VAULT', color: 'text-primary-container' },
    { key: 'dfir', label: '03 // DFIR & REVERSE ENGINEERING VAULT', color: 'text-secondary-fixed' },
    { key: 'grc', label: '04 // GRC, AUDIT & QUANTITATIVE RISK VAULT', color: 'text-tertiary-fixed' },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
      {/* Header & Search */}
      <div className="mb-8 flex flex-col justify-between gap-6 border-b border-outline-variant/20 pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
            KATASH EFFICIENCY INDEX (KEI™) // 24+ VETTED RESOURCES
          </span>
          <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
            Exhaustive Resource Vault &amp; Efficiency Matrix
          </h1>
          <p className="mt-2 max-w-2xl font-body-md text-body-md text-on-surface-variant">
            Every syllabus, lab platform, and framework scored rigorously by practical keyboard
            hours, industry relevance, pricing ROI, and hiring credibility.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-96">
          <div className="flex items-center gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-2.5 focus-within:border-primary-container">
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[20px] text-primary-container">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search OSCP, PortSwigger, Splunk, Sigma, FAIR..."
              aria-label="Search cybersecurity resources"
              className="w-full bg-transparent font-body-sm text-sm text-on-surface placeholder-outline focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between font-label-xs text-label-xs text-outline">
            <span>MATCHING NODES: {filteredResources.length}</span>
            <span className="text-secondary-fixed">BOOKMARKS: {savedCount}</span>
          </div>
        </div>
      </div>

      {/* KEI Formula & 4 Vector Cards */}
      <div className="mb-10 rounded-2xl border border-primary-container/25 bg-surface-container-low p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-label-xs text-label-xs text-primary-container uppercase">
              KEI™ SCORING ARCHITECTURE
            </span>
            <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
              KEI = (0.35 × HPD) + (0.30 × RWR) + (0.20 × PVI) + (0.15 × IRB)
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KEI_VECTORS.map((v) => (
            <div
              key={v.code}
              className="rounded-xl border border-outline-variant/25 bg-surface-container p-4"
            >
              <div className="flex items-center justify-between">
                <span className={`font-label-xs text-label-xs ${v.accentText}`}>{v.code}</span>
                <span aria-hidden="true" className={`material-symbols-outlined select-none text-[18px] ${v.iconColor}`}>
                  {v.icon}
                </span>
              </div>
              <h3 className="mt-2 font-body-md text-sm font-bold text-on-surface">{v.title}</h3>
              <p className="mt-1 font-body-sm text-xs text-on-surface-variant">{v.desc}</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
                <div className={`h-full ${v.barColor} ${v.barWidth}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                soundEngine.playKeyClick();
                setFilter(f.id);
              }}
              className={`rounded-lg border px-4 py-2 font-label-xs text-label-xs uppercase transition-all ${
                active
                  ? 'border-primary-container bg-primary-container text-on-primary-fixed font-bold'
                  : 'border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {f.label}
              {f.id === 'saved' ? ` (${savedCount})` : ''}
            </button>
          );
        })}
      </div>

      {/* Filtered Resource Domains */}
      {filteredResources.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-12 text-center">
          <span aria-hidden="true" className="material-symbols-outlined select-none text-4xl text-outline">
            search_off
          </span>
          <h3 className="mt-3 font-headline-sm text-headline-sm text-on-surface">
            No matching resources found
          </h3>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            Try clearing your search query or switching back to All Resources.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFilter('all');
            }}
            className="mt-4 rounded-lg bg-primary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {domains.map((dom) => {
            const items = filteredResources.filter((r) => r.domain === dom.key);
            if (items.length === 0) return null;
            return (
              <div key={dom.key}>
                <h2 className={`mb-4 font-label-md text-label-md ${dom.color}`}>{dom.label}</h2>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((res) => {
                    const isSaved = Boolean(savedIds[res.id]);
                    const isUpvoted = Boolean(upvotedIds[res.id]);
                    const voteCount = votes[res.id] ?? res.votes;
                    return (
                      <div
                        key={res.id}
                        className="flex flex-col justify-between rounded-xl border border-outline-variant/30 bg-surface-container-low p-5 transition-all hover:border-primary-container/45"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded px-2.5 py-0.5 font-label-xs text-label-xs ${
                                res.badgeStyle === 'free'
                                  ? 'bg-secondary-container/15 text-secondary-fixed'
                                  : res.badgeStyle === 'enterprise'
                                    ? 'bg-tertiary-container/20 text-tertiary-fixed'
                                    : 'bg-primary-container/15 text-primary-container'
                              }`}
                            >
                              {res.badge}
                            </span>
                            <span className="rounded border border-primary-container/30 bg-surface-container px-2 py-0.5 font-code-md text-xs font-bold text-primary-container">
                              KEI {res.keiScore}
                            </span>
                          </div>

                          <h3 className="mt-3 font-headline-sm text-base font-bold text-on-surface">
                            <a
                              href={res.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-container"
                            >
                              <span>{res.title}</span>
                              <span
                                aria-hidden="true"
                                className="material-symbols-outlined select-none text-[15px] text-outline"
                              >
                                open_in_new
                              </span>
                            </a>
                          </h3>
                          <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                            {res.desc}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {res.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-surface-container px-2 py-0.5 font-label-xs text-[10px] text-on-surface-variant"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/20 pt-3">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleVote(res)}
                              aria-label={`Upvote ${res.title}`}
                              className={`flex items-center gap-1 rounded border px-2 py-1 font-label-xs text-label-xs transition-colors ${
                                isUpvoted
                                  ? 'border-secondary-container bg-secondary-container/15 text-secondary-fixed'
                                  : 'border-outline-variant/30 bg-surface-container text-on-surface-variant hover:text-on-surface'
                              }`}
                            >
                              <span aria-hidden="true" className="material-symbols-outlined select-none text-[14px]">
                                thumb_up
                              </span>
                              <span>{voteCount}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleSave(res)}
                              aria-label={`Bookmark ${res.title}`}
                              className={`flex items-center rounded border p-1 transition-colors ${
                                isSaved
                                  ? 'border-primary-container bg-primary-container/15 text-primary-container'
                                  : 'border-outline-variant/30 bg-surface-container text-on-surface-variant hover:text-on-surface'
                              }`}
                            >
                              <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                                {isSaved ? 'bookmark' : 'bookmark_border'}
                              </span>
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <a
                              href={res.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 font-label-xs text-label-xs text-secondary-fixed uppercase hover:underline"
                            >
                              <span>Official Site</span>
                              <span aria-hidden="true" className="material-symbols-outlined select-none text-[13px]">
                                open_in_new
                              </span>
                            </a>

                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playKeyClick();
                                setActiveSyllabus(res);
                              }}
                              className="flex items-center gap-1 font-label-xs text-label-xs text-primary-container uppercase hover:underline"
                            >
                              <span>{res.ctaLabel}</span>
                              <span aria-hidden="true" className="material-symbols-outlined select-none text-[14px]">
                                menu_book
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 18-Month Cost vs. Skill Accumulation Velocity Chart */}
      <div className="mt-12 grid grid-cols-1 gap-8 rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="font-label-xs text-label-xs text-primary-container">
            ROI TELEMETRY // 18-MONTH SKILL ACCUMULATION VELOCITY
          </span>
          <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
            Open Autodidact Stack ($0–$300) vs. Commercial Bootcamps ($12,000+)
          </h3>
          <svg viewBox="0 0 560 210" className="mt-4 w-full" aria-hidden="true">
            <line x1="40" y1="175" x2="530" y2="175" stroke="#3a494b" strokeWidth="1" />
            <line x1="40" y1="25" x2="40" y2="175" stroke="#3a494b" strokeWidth="1" />
            <polyline
              fill="none"
              stroke="#16ff9e"
              strokeWidth="3"
              points="40,170 120,140 210,105 310,68 420,42 520,26"
            />
            <polyline
              fill="none"
              stroke="#ffb4ab"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              points="40,170 120,130 210,115 310,104 420,96 520,88"
            />
            <text x="355" y="34" fill="#16ff9e" fontSize="11" fontFamily="JetBrains Mono">
              KEI™ OPEN LAB STACK (9.8 ROI)
            </text>
            <text x="330" y="114" fill="#ffb4ab" fontSize="11" fontFamily="JetBrains Mono">
              PASSIVE BOOTCAMP ($14K COST)
            </text>
            <text x="45" y="195" fill="#849495" fontSize="10" fontFamily="JetBrains Mono">
              MONTH 0
            </text>
            <text x="260" y="195" fill="#849495" fontSize="10" fontFamily="JetBrains Mono">
              MONTH 9
            </text>
            <text x="475" y="195" fill="#849495" fontSize="10" fontFamily="JetBrains Mono">
              MONTH 18
            </text>
          </svg>
        </div>

        <div className="flex flex-col justify-center gap-4 lg:col-span-5">
          <div className="rounded-xl border border-secondary-container/30 bg-surface-container p-4">
            <div className="font-label-xs text-label-xs text-secondary-fixed">
              OPEN AUTODIDACT STACK
            </div>
            <p className="mt-1 font-body-sm text-xs text-on-surface-variant">
              Combining PortSwigger, OverTheWire, 13Cubed, MITRE Navigator, and Kataksh Cyber Range
              achieves OSCP/SOC readiness at &lt;3% of traditional tuition.
            </p>
          </div>
          <div className="rounded-xl border border-error/30 bg-error-container/15 p-4">
            <div className="font-label-xs text-label-xs text-error">
              COMMERCIAL BOOTCAMP TRAP
            </div>
            <p className="mt-1 font-body-sm text-xs text-on-error-container">
              Slide-heavy programs plateau around Month 6 without practical shell muscle memory or
              real forensic log parsing.
            </p>
          </div>
        </div>
      </div>

      {/* Practitioner Reviews + Add Modal Trigger */}
      <div className="mt-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
              FIELD INTELLIGENCE REPORTS
            </span>
            <h2 className="mt-1 font-headline-lg text-headline-lg text-on-surface">
              Verified Practitioner Reviews
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2.5 font-label-md text-label-md font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[18px]">
              rate_review
            </span>
            <span>Submit Review Log</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-xl border border-outline-variant/30 bg-surface-container-low p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/40 bg-surface-container font-label-md text-label-md font-bold ${rev.initialsColor}`}
                    >
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-body-sm text-sm font-bold text-on-surface">
                        {rev.handle}
                      </div>
                      <div className="font-label-xs text-label-xs text-outline">{rev.role}</div>
                    </div>
                  </div>
                  <span className={`font-label-xs text-label-xs ${rev.certColor}`}>
                    {rev.certBadge}
                  </span>
                </div>
                <p className="mt-4 font-body-sm text-body-sm italic text-on-surface-variant">
                  {rev.quote}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-outline-variant/20 pt-3 font-label-xs text-label-xs">
                <span className="text-on-surface">REVIEWED: {rev.reviewed}</span>
                <span className="text-primary-container">KEI {rev.kei}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resource Syllabus & Official Access Modal */}
      {activeSyllabus && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 px-4 backdrop-blur-md"
          onClick={() => setActiveSyllabus(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="syllabus-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl space-y-5 rounded-2xl border border-primary-container/40 bg-surface-container-low p-6 shadow-[0_0_48px_rgba(0,243,255,0.22)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-primary-container/35 bg-primary-container/15 px-2.5 py-0.5 font-label-xs text-label-xs text-primary-container">
                    KEI {activeSyllabus.keiScore}
                  </span>
                  <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
                    {activeSyllabus.badge}
                  </span>
                </div>
                <h3
                  id="syllabus-modal-title"
                  className="mt-2 font-headline-sm text-headline-sm text-on-surface"
                >
                  {activeSyllabus.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close syllabus modal"
                onClick={() => setActiveSyllabus(null)}
                className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none">
                  close
                </span>
              </button>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant">
              {activeSyllabus.desc}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-outline-variant/25 bg-surface-container p-3.5">
                <div className="font-label-xs text-label-xs text-outline uppercase">
                  Estimated Effort
                </div>
                <div className="mt-1 font-body-sm text-sm font-semibold text-on-surface">
                  {activeSyllabus.duration}
                </div>
              </div>
              <div className="rounded-xl border border-outline-variant/25 bg-surface-container p-3.5">
                <div className="font-label-xs text-label-xs text-outline uppercase">
                  Prerequisites
                </div>
                <div className="mt-1 font-body-sm text-sm font-semibold text-on-surface">
                  {activeSyllabus.prerequisites}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2.5 font-label-xs text-label-xs text-primary-container uppercase">
                Core Curriculum &amp; Lab Syllabus
              </div>
              <ul className="space-y-2">
                {activeSyllabus.syllabusModules.map((mod, idx) => (
                  <li
                    key={mod}
                    className="flex items-start gap-2.5 rounded-lg border border-outline-variant/20 bg-surface-container-lowest px-3.5 py-2.5 font-body-sm text-sm text-on-surface"
                  >
                    <span className="shrink-0 font-code-md text-xs text-secondary-fixed">
                      0{idx + 1}.
                    </span>
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/20 pt-4">
              <a
                href={getViewHref(activeSyllabus.targetView ?? 'roadmaps')}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    const target = activeSyllabus.targetView ?? 'roadmaps';
                    setActiveSyllabus(null);
                    onNavigate(target);
                  }
                }}
                className="flex items-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-container px-4 py-2.5 font-label-xs text-label-xs text-on-surface uppercase hover:border-primary-container"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                  explore
                </span>
                <span>Practice in Kataksh {activeSyllabus.targetView ?? 'roadmaps'}</span>
              </a>

              <a
                href={activeSyllabus.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-primary-container px-5 py-2.5 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
              >
                <span>Open Official Resource</span>
                <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Review Submission Modal */}
      {reviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 px-4 backdrop-blur-md"
          onClick={() => setReviewModalOpen(false)}
        >
          <form
            onSubmit={handleSubmitReview}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-primary-container/40 bg-surface-container-low p-6 shadow-[0_0_40px_rgba(0,243,255,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Submit Field Review Log
              </h3>
              <button
                type="button"
                aria-label="Close review modal"
                onClick={() => setReviewModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none">
                  close
                </span>
              </button>
            </div>

            <div>
              <label className="mb-1 block font-label-xs text-label-xs text-outline uppercase">
                Operator Handle *
              </label>
              <input
                type="text"
                value={newHandle}
                onChange={(e) => setNewHandle(e.target.value)}
                placeholder="@cyber_ranger"
                className="w-full rounded-lg border border-outline-variant/40 bg-surface-container px-3 py-2 font-body-sm text-sm text-on-surface focus:border-primary-container focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-label-xs text-label-xs text-outline uppercase">
                  Role / Level
                </label>
                <input
                  type="text"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="SOC Analyst // L4"
                  className="w-full rounded-lg border border-outline-variant/40 bg-surface-container px-3 py-2 font-body-sm text-sm text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-label-xs text-label-xs text-outline uppercase">
                  Resource Reviewed
                </label>
                <input
                  type="text"
                  value={newResource}
                  onChange={(e) => setNewResource(e.target.value)}
                  placeholder="Splunk BOTS"
                  className="w-full rounded-lg border border-outline-variant/40 bg-surface-container px-3 py-2 font-body-sm text-sm text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-label-xs text-label-xs text-outline uppercase">
                Field Notes / Outcome *
              </label>
              <textarea
                rows={3}
                value={newQuote}
                onChange={(e) => setNewQuote(e.target.value)}
                placeholder="Share what practical capabilities improved..."
                className="w-full rounded-lg border border-outline-variant/40 bg-surface-container px-3 py-2 font-body-sm text-sm text-on-surface focus:border-primary-container focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="rounded-lg border border-outline-variant/40 px-4 py-2 font-label-xs text-label-xs text-on-surface-variant uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-primary-container px-5 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
              >
                Publish Review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
