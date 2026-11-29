import { useCallback, useEffect, useRef, useState } from 'react';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ToastBanner, ToastState } from './components/ToastBanner';
import { CyberRangeView } from './pages/CyberRangeView';
import { DomainsView } from './pages/DomainsView';
import { HubView } from './pages/HubView';
import { MindMapView } from './pages/MindMapView';
import { PrivacyPolicyView } from './pages/PrivacyPolicyView';
import { RoadmapsView } from './pages/RoadmapsView';
import { VaultView } from './pages/VaultView';
import { AppView, DomainSubTab, RoadmapMode } from './types/cyber';
import { getViewHref, parseHashRoute } from './utils/navigation';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const initialRoute = parseHashRoute(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [domainSubTab, setDomainSubTab] = useState<DomainSubTab>(
    initialRoute.domainSubTab ?? 'overview'
  );
  const [roadmapMode, setRoadmapMode] = useState<RoadmapMode>(
    initialRoute.roadmapMode ?? 'elite'
  );
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string, variant: 'cyan' | 'emerald' | 'error' = 'cyan') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3600);
    },
    []
  );

  const handleToggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      soundEngine.enabled = next;
      if (next) {
        soundEngine.playSuccess();
        showToast('Tactical Audio Synthesizer enabled.', 'emerald');
      } else {
        showToast('Tactical Audio Synthesizer muted.', 'cyan');
      }
      return next;
    });
  }, [showToast]);

  const handleNavigate = useCallback(
    (
      view: AppView,
      opts?: { domainSubTab?: DomainSubTab; roadmapMode?: RoadmapMode }
    ) => {
      setActiveView(view);
      if (opts?.domainSubTab) {
        setDomainSubTab(opts.domainSubTab);
      }
      if (opts?.roadmapMode) {
        setRoadmapMode(opts.roadmapMode);
      }
      const nextHash = getViewHref(view, {
        domainSubTab: opts?.domainSubTab,
        roadmapMode: opts?.roadmapMode,
      });
      if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleDomainSubTabChange = useCallback((tab: DomainSubTab) => {
    setDomainSubTab(tab);
    const nextHash = getViewHref('domains', { domainSubTab: tab });
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleRoadmapModeChange = useCallback((mode: RoadmapMode) => {
    setRoadmapMode(mode);
    const nextHash = getViewHref('roadmaps', { roadmapMode: mode });
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  // Sync browser back/forward navigation with hash routes
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setActiveView(parsed.view);
      if (parsed.domainSubTab) setDomainSubTab(parsed.domainSubTab);
      if (parsed.roadmapMode) setRoadmapMode(parsed.roadmapMode);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global keyboard shortcuts (Ctrl/Cmd+K, Ctrl/Cmd+M, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playKeyClick();
        setCommandPaletteOpen((open) => !open);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        handleToggleAudio();
      } else if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggleAudio]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface selection:bg-primary-container selection:text-on-primary-fixed">
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      <main className="flex-1 pt-20">
        {activeView === 'hub' && <HubView onNavigate={handleNavigate} />}
        {activeView === 'roadmaps' && (
          <RoadmapsView
            mode={roadmapMode}
            onModeChange={handleRoadmapModeChange}
            onNavigate={(view) => handleNavigate(view)}
            onNotify={showToast}
          />
        )}
        {activeView === 'domains' && (
          <DomainsView
            subTab={domainSubTab}
            onSubTabChange={handleDomainSubTabChange}
            onNavigate={(view) => handleNavigate(view)}
            onNotify={showToast}
          />
        )}
        {activeView === 'mind-map' && (
          <MindMapView onNavigate={handleNavigate} onNotify={showToast} />
        )}
        {activeView === 'vault' && (
          <VaultView onNavigate={(view) => handleNavigate(view)} onNotify={showToast} />
        )}
        {activeView === 'cyber-range' && (
          <CyberRangeView
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            onNotify={showToast}
          />
        )}
        {activeView === 'privacy' && (
          <PrivacyPolicyView onNavigate={(view) => handleNavigate(view)} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CommandPaletteModal
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onToggleAudio={handleToggleAudio}
        audioEnabled={audioEnabled}
      />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
