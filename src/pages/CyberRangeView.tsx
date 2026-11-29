import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { DisclaimerModal } from '../components/DisclaimerModal';
import { ResilientImage } from '../components/ResilientImage';
import {
  acknowledgeDisclaimer,
  DISCLAIMER_PARAGRAPHS,
  DISCLAIMER_TITLE,
  hasAcknowledgedDisclaimer,
} from '../data/disclaimer';
import {
  INITIAL_THREAT_STREAM,
  PRACTICE_PLATFORMS,
  RANGE_SCENARIOS,
  TOPOLOGY_NODES,
  TopologyNode,
} from '../data/rangeData';
import { RangeScenario, TerminalEntry, ThreatAlert } from '../types/cyber';
import { soundEngine } from '../utils/soundEngine';

interface CyberRangeViewProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onNotify: (message: string, variant?: 'cyan' | 'emerald' | 'error') => void;
}

const INITIAL_TERMINAL: TerminalEntry[] = [
  {
    id: 'init-1',
    type: 'cyan',
    text: '[SIMULATED DEMO SHELL] KATAKSH EDUCATIONAL CLI PREVIEW // NO REAL NETWORK OR VM ATTACHED',
  },
  {
    id: 'init-2',
    type: 'info',
    text: 'Type "help" or click a sample command button to preview educational tool outputs.',
  },
  {
    id: 'init-3',
    type: 'warn',
    text: '[NOTICE] For real hands-on VMs and live target machines, launch the official labs linked below (TryHackMe, PortSwigger, HTB).',
  },
];

export function CyberRangeView({
  audioEnabled,
  onToggleAudio,
  onNotify,
}: CyberRangeViewProps) {
  const [terminalLines, setTerminalLines] = useState<TerminalEntry[]>(INITIAL_TERMINAL);
  const [cmdInput, setCmdInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  const [selectedNode, setSelectedNode] = useState<TopologyNode>(TOPOLOGY_NODES[1]);
  const [scenarioFilter, setScenarioFilter] = useState<'all' | RangeScenario['category']>('all');
  const [activeScenarioTitle, setActiveScenarioTitle] = useState<string>(
    'Active Directory Forest Takeover'
  );

  const [alerts, setAlerts] = useState<ThreatAlert[]>(INITIAL_THREAT_STREAM);
  const [streamPaused, setStreamPaused] = useState(true);

  const [disclaimerAck, setDisclaimerAck] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return hasAcknowledgedDisclaimer(window.localStorage);
  });
  const [disclaimerModalOpen, setDisclaimerModalOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !hasAcknowledgedDisclaimer(window.localStorage);
  });

  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);
  const realLabsSectionRef = useRef<HTMLDivElement | null>(null);
  const didMountRef = useRef(false);

  // Scroll only the internal terminal pane (never the outer viewport) when new output arrives
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const container = terminalContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [terminalLines]);

  // Live telemetry demo heartbeat when explicitly unpaused
  useEffect(() => {
    if (streamPaused) return;
    const pool: Omit<ThreatAlert, 'id' | 'time'>[] = [
      {
        severity: 'HIGH',
        title: '[DEMO EVENT] PowerShell EncodedCommand Base64 Pattern',
        source: '10.240.12.10 -> LSASS Memory (Sample)',
        node: 'DC-01',
        mitre: 'T1059.001',
      },
      {
        severity: 'CRITICAL',
        title: '[DEMO EVENT] Golden Ticket TGT Lifetime Anomaly (Sample)',
        source: '10.240.12.5 -> 10.240.12.10:88 (Sample)',
        node: 'DC-01',
        mitre: 'T1558.001',
      },
      {
        severity: 'MEDIUM',
        title: '[DEMO EVENT] GraphQL Introspection Enumeration Burst (Sample)',
        source: '198.51.100.77 -> 10.240.12.105:443 (Sample)',
        node: 'API-GW',
        mitre: 'T1190',
      },
    ];
    let counter = 0;
    const interval = setInterval(() => {
      const item = pool[counter % pool.length];
      counter += 1;
      const now = new Date();
      const timeStr = now.toISOString().slice(11, 19) + ' UTC';
      setAlerts((prev) => [
        {
          id: `live-${Date.now()}`,
          time: timeStr,
          ...item,
        },
        ...prev.slice(0, 7),
      ]);
    }, 9000);
    return () => clearInterval(interval);
  }, [streamPaused]);

  const appendLines = (entries: Omit<TerminalEntry, 'id'>[]) => {
    setTerminalLines((prev) => [
      ...prev,
      ...entries.map((e, i) => ({ ...e, id: `${Date.now()}-${i}-${Math.random()}` })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      soundEngine.playClear();
      setTerminalLines([
        {
          id: `cleared-${Date.now()}`,
          type: 'cyan',
          text: '[SIMULATED DEMO SHELL] BUFFER CLEARED // NO REAL SYSTEM CONNECTED (type "help")',
        },
      ]);
      return;
    }

    appendLines([{ type: 'command', text: `demo@kataksh-sim:~# ${trimmed}` }]);

    if (cmd === 'help') {
      soundEngine.playCommandExecute();
      appendLines([
        {
          type: 'cyan',
          text: 'DEMO PREVIEW COMMANDS: nmap, hydra, msfconsole, volatility, suricata, mitre-lookup, status, whoami, audio, clear, help',
        },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'info',
          text: '[DEMO OUTPUT] Simulated shell user: demo-learner (static frontend preview — no OS shell).',
        },
      ]);
      return;
    }

    if (cmd === 'status') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'warn',
          text: `[DEMO MODE] Frontend Simulation Active | Selected Topic: ${activeScenarioTitle} | Real VMs Provisioned: 0 (use linked external labs below).`,
        },
      ]);
      return;
    }

    if (cmd === 'nmap') {
      soundEngine.playCommandExecute();
      const targetIp = arg.match(/\d+\.\d+\.\d+\.\d+/)?.[0] ?? selectedNode.ip;
      appendLines([
        { type: 'info', text: `[DEMO OUTPUT] Simulated Nmap example against ${targetIp} (no packets sent)...` },
        {
          type: 'success',
          text: `Example service fingerprint: 22/tcp open ssh | 88/tcp open kerberos-sec | 443/tcp open https (${selectedNode.os})`,
        },
      ]);
      return;
    }

    if (cmd === 'hydra') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'warn', text: '[DEMO OUTPUT] Illustrative brute-force syntax preview (no real network auth attempted)...' },
        {
          type: 'info',
          text: 'Example Hydra finding format: [22][ssh] host: 10.240.12.105  login: svc_deploy  password: [REDACTED_DEMO]',
        },
      ]);
      return;
    }

    if (cmd === 'msfconsole') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'cyan', text: '[DEMO OUTPUT] =[ Metasploit Framework Educational Output Preview ]=' },
        {
          type: 'info',
          text: 'Illustrates session telemetry formatting. Practice real exploitation ethically inside TryHackMe or Hack The Box.',
        },
      ]);
      return;
    }

    if (cmd === 'volatility') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'info', text: '[DEMO OUTPUT] Volatility 3 example: windows.pslist.PsList...' },
        {
          type: 'error',
          text: 'Example triage line: PID 4180 | svchost_inject.exe | PPID 1024 | Unbacked RWX region indicator',
        },
      ]);
      return;
    }

    if (cmd === 'suricata') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'cyan', text: '[DEMO OUTPUT] Suricata rule syntax validation example (-T)...' },
        {
          type: 'success',
          text: '[SAMPLE] Configuration test completed: 1,420 example signatures validated (static preview).',
        },
      ]);
      return;
    }

    if (cmd === 'mitre-lookup') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'cyan',
          text: `[DEMO REFERENCE] MITRE ATT&CK ${arg || 'T1558.003'}: Kerberoasting / Credential Access -> Mitigate via gMSA & AES-256 Kerberos.`,
        },
      ]);
      return;
    }

    if (cmd === 'cve') {
      soundEngine.playCommandExecute();
      appendLines([
        {
          type: 'warn',
          text: '[DEMO SAMPLE] Illustrative SSRF / API advisory format (no live vulnerability feed attached).',
        },
      ]);
      return;
    }

    if (cmd === 'audio') {
      onToggleAudio();
      appendLines([
        {
          type: 'info',
          text: `Audio synthesizer toggled: ${!audioEnabled ? 'ONLINE' : 'MUTED'}`,
        },
      ]);
      return;
    }

    if (cmd === 'demo-preview') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'cyan',
          text: `[DEMO PREVIEW] Loaded walkthrough context for ${arg || activeScenarioTitle}. Use the official platform links below for a live lab VM.`,
        },
      ]);
      return;
    }

    soundEngine.playError();
    appendLines([
      {
        type: 'error',
        text: `sim: ${cmd}: unrecognized demo keyword. Type "help" for available preview commands.`,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(cmdInput);
    setCmdInput('');
  };

  const previewScenarioDemo = (scen: RangeScenario) => {
    soundEngine.playCommandExecute();
    setActiveScenarioTitle(scen.title);
    executeCommand(scen.command);
    const matchedNode = TOPOLOGY_NODES.find((n) => scen.ip.startsWith(n.ip));
    if (matchedNode) setSelectedNode(matchedNode);
    onNotify(`Loaded CLI demo preview for "${scen.title}". Use card links for real labs.`, 'cyan');
  };

  const handleAcknowledgeDisclaimer = () => {
    acknowledgeDisclaimer(typeof window !== 'undefined' ? window.localStorage : null);
    setDisclaimerAck(true);
    setDisclaimerModalOpen(false);
    soundEngine.playSuccess();
  };

  const handleResetDemo = () => {
    soundEngine.playClear();
    setTerminalLines(INITIAL_TERMINAL);
    onNotify('Simulated demo terminal reset.', 'cyan');
  };

  const filteredScenarios = useMemo(() => {
    if (scenarioFilter === 'all') return RANGE_SCENARIOS;
    return RANGE_SCENARIOS.filter((s) => s.category === scenarioFilter);
  }, [scenarioFilter]);

  return (
    <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
      {/* Mandatory Educational Disclaimer Banner */}
      <div className="mb-6 rounded-2xl border border-tertiary-container/45 bg-tertiary-container/10 p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined select-none mt-0.5 text-[24px] text-tertiary-container"
            >
              info
            </span>
            <div>
              <div className="font-label-xs text-label-xs text-tertiary-container uppercase">
                SIMULATION NOTICE // {DISCLAIMER_TITLE}
              </div>
              <p className="mt-1 font-body-sm text-body-sm text-on-surface">
                The terminal and topology viewer on this page are{' '}
                <strong>frontend educational demos only</strong> — no virtual machines, real
                networks, or live attacks run here. Use the{' '}
                <strong>Official Hands-On Labs</strong> below (TryHackMe, PortSwigger Academy,
                Hack The Box, PwnedLabs) to practice on real systems.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDisclaimerModalOpen(true)}
            className="shrink-0 rounded-lg border border-tertiary-container/50 bg-surface-container-low px-4 py-2 font-label-xs text-label-xs text-tertiary-container uppercase hover:bg-surface-container"
          >
            Read Full Disclaimer
          </button>
        </div>
      </div>

      {/* Top Range HUD Bar */}
      <div className="mb-8 flex flex-col justify-between gap-5 rounded-2xl border border-primary-container/30 bg-surface-container-low p-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-label-xs text-label-xs text-secondary-fixed">
            <span className="rounded border border-tertiary-container/40 bg-tertiary-container/15 px-2 py-0.5 text-tertiary-container">
              UI DEMO ONLY
            </span>
            <span>EDUCATIONAL LAB DIRECTORY + SIMULATED CLI PREVIEW</span>
          </div>
          <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
            Cyber Range Practice Labs &amp; Demo Terminal
          </h1>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              realLabsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-primary-container px-4 py-2.5 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              open_in_new
            </span>
            <span>Browse Real Practice Labs</span>
          </button>

          <button
            type="button"
            onClick={() => setDisclaimerModalOpen(true)}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-tertiary-container/40 bg-tertiary-container/10 px-4 py-2.5 font-label-xs text-label-xs text-tertiary-container uppercase hover:bg-tertiary-container/20"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              gavel
            </span>
            <span>Educational Disclaimer</span>
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-outline-variant/40 bg-surface-container px-4 py-2.5 font-label-xs text-label-xs text-on-surface-variant uppercase hover:border-primary-container hover:text-on-surface"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              restart_alt
            </span>
            <span>Reset Demo Shell</span>
          </button>
        </div>
      </div>

      {/* Real Hands-On Lab Directory (Scenario Mapping) */}
      <div ref={realLabsSectionRef} id="real-labs" className="mb-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
              VERIFIED EXTERNAL HANDS-ON LABS // DIRECT PLATFORM LINKS
            </span>
            <h2 className="mt-1 font-headline-lg text-headline-lg text-on-surface">
              Real Practice Paths by Security Scenario
            </h2>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              Instead of simulated local VMs, launch real interactive labs directly on TryHackMe,
              PortSwigger Web Security Academy, PwnedLabs, and official training portals.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Tracks (5)' },
                { id: 'red', label: 'Red & AppSec' },
                { id: 'dfir', label: 'DFIR' },
                { id: 'cloud', label: 'Cloud IAM' },
                { id: 'ot', label: 'SCADA / OT' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setScenarioFilter(cat.id)}
                className={`rounded-lg border px-3 py-1.5 font-label-xs text-label-xs uppercase ${
                  scenarioFilter === cat.id
                    ? 'border-primary-container bg-primary-container text-on-primary-fixed font-bold'
                    : 'border-outline-variant/30 bg-surface-container-low text-on-surface-variant'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredScenarios.map((scen) => (
            <div
              key={scen.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-low transition-all hover:border-primary-container/50"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-outline-variant/20">
                <ResilientImage
                  src={scen.imageUrl}
                  alt={scen.title}
                  className="h-full w-full object-cover"
                  fallbackIcon={scen.fallbackIcon}
                  fallbackGradient={scen.fallbackGradient}
                  fallbackLabel={scen.badge}
                />
                <span className="absolute top-3 left-3 rounded border border-outline-variant/40 bg-surface-container-lowest/90 px-2.5 py-1 font-label-xs text-label-xs text-on-surface backdrop-blur-md">
                  {scen.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-headline-sm text-base font-bold text-on-surface">
                    {scen.title}
                  </h3>
                  <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                    {scen.desc}
                  </p>

                  {scen.availabilityNote && (
                    <div className="mt-3 rounded-lg border border-tertiary-container/35 bg-tertiary-container/10 p-2.5 font-body-sm text-xs text-tertiary-fixed">
                      {scen.availabilityNote}
                    </div>
                  )}

                  <div className="mt-4 space-y-2">
                    <div className="font-label-xs text-[10px] tracking-wider text-secondary-fixed uppercase">
                      Launch Real Practice Labs
                    </div>
                    {scen.realLabs.map((lab) => (
                      <a
                        key={lab.url + lab.label}
                        href={lab.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg border border-primary-container/35 bg-surface-container px-3 py-2 font-label-xs text-xs text-on-surface transition-colors hover:border-primary-container hover:bg-primary-container/15 hover:text-primary"
                      >
                        <span className="truncate font-medium">{lab.label}</span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          {lab.tier && (
                            <span className="rounded bg-surface-container-highest px-1.5 py-0.5 text-[10px] text-secondary-fixed">
                              {lab.tier}
                            </span>
                          )}
                          <span
                            aria-hidden="true"
                            className="material-symbols-outlined select-none text-[14px] text-primary-container"
                          >
                            open_in_new
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3 border-t border-outline-variant/20 pt-3">
                  <div className="flex flex-wrap justify-between gap-2 font-code-md text-[11px] text-outline">
                    <span>MITRE: {scen.mitre}</span>
                    <span>EST: {scen.duration}</span>
                    <span>{scen.difficulty}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => previewScenarioDemo(scen)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-4 py-2 font-label-xs text-label-xs text-on-surface-variant uppercase transition-colors hover:border-primary-container/50 hover:text-primary"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined select-none text-[15px]">
                      terminal
                    </span>
                    <span>Preview Simulated CLI Demo</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended General Free & Official Practice Platforms */}
      <div className="mb-12 rounded-2xl border border-secondary-container/30 bg-surface-container-low p-6">
        <div className="mb-5">
          <span className="font-label-xs text-label-xs text-secondary-fixed uppercase">
            OFFICIAL HANDS-ON TRAINING PLATFORMS
          </span>
          <h2 className="mt-1 font-headline-lg text-headline-lg text-on-surface">
            Recommended Real Practice Environments
          </h2>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            Start with TryHackMe or PortSwigger Web Security Academy for free, browser-accessible
            interactive labs on real isolated infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_PLATFORMS.map((plat) => (
            <a
              key={plat.id}
              href={plat.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col justify-between rounded-xl border p-5 transition-all hover:-translate-y-0.5 ${
                plat.primary
                  ? 'border-secondary-container/60 bg-secondary-container/10 hover:border-secondary-container'
                  : 'border-outline-variant/30 bg-surface-container-lowest hover:border-primary-container/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-label-xs text-[10px] uppercase ${
                      plat.primary ? 'text-secondary-fixed font-bold' : 'text-primary-container'
                    }`}
                  >
                    {plat.badge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined select-none text-[16px] text-outline group-hover:text-primary-container"
                  >
                    open_in_new
                  </span>
                </div>
                <h3 className="mt-2 font-headline-sm text-base font-bold text-on-surface group-hover:text-primary">
                  {plat.name}
                </h3>
                <p className="mt-1 font-label-xs text-label-xs text-outline">{plat.focus}</p>
                <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                  {plat.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-outline-variant/20 pt-3 font-label-xs text-label-xs">
                <span className="text-secondary-fixed">{plat.cost}</span>
                <span className="text-primary-container uppercase">Open Platform →</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Interactive Demo Split Deck: Simulated Terminal + Topology Preview */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Simulated Interactive Terminal Demo */}
        <div className="flex flex-col rounded-2xl border border-primary-container/35 bg-surface-container-lowest p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/25 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-error" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary-container" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary-container" />
              <span className="ml-2 font-label-xs text-label-xs text-primary-container">
                SIMULATED TERMINAL DEMO // EDUCATIONAL PREVIEW ONLY
              </span>
            </div>
            <span className="rounded border border-tertiary-container/40 bg-tertiary-container/10 px-2 py-0.5 font-label-xs text-[10px] text-tertiary-container">
              FRONTEND DEMO (NO REAL VM)
            </span>
          </div>

          {/* Quick Sample Command Preview Buttons */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { label: 'nmap (demo)', cmd: `nmap -sV ${selectedNode.ip}` },
              { label: 'hydra (demo)', cmd: 'hydra -l svc_deploy ssh://10.240.12.105' },
              { label: 'msfconsole (demo)', cmd: 'msfconsole -q' },
              { label: 'volatility (demo)', cmd: 'volatility -f memdump.raw windows.pslist' },
              { label: 'suricata (demo)', cmd: 'suricata -T' },
              { label: 'mitre-lookup', cmd: 'mitre-lookup T1558.003' },
              { label: 'status', cmd: 'status' },
              { label: 'clear', cmd: 'clear' },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => {
                  executeCommand(btn.cmd);
                  terminalInputRef.current?.focus();
                }}
                className="rounded border border-outline-variant/30 bg-surface-container px-2.5 py-1 font-code-md text-[11px] text-primary transition-colors hover:border-primary-container"
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Terminal Stream */}
          <div
            ref={terminalContainerRef}
            onClick={() => terminalInputRef.current?.focus()}
            className="mt-3 min-h-[18rem] max-h-[22rem] flex-1 overflow-y-auto rounded-xl border border-outline-variant/20 bg-background p-4 font-code-md text-xs leading-relaxed"
          >
            {terminalLines.map((line) => (
              <div
                key={line.id}
                className={
                  line.type === 'command'
                    ? 'mt-1.5 font-bold text-secondary-fixed'
                    : line.type === 'error'
                      ? 'text-error'
                      : line.type === 'success'
                        ? 'text-secondary-container'
                        : line.type === 'warn'
                          ? 'text-tertiary-fixed'
                          : line.type === 'cyan'
                            ? 'text-primary-container'
                            : 'text-on-surface-variant'
                }
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Command Prompt Input */}
          <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
            <span className="shrink-0 font-code-md text-xs text-secondary-fixed">
              demo@kataksh-sim:~#
            </span>
            <input
              ref={terminalInputRef}
              type="text"
              value={cmdInput}
              onChange={(e) => {
                soundEngine.playKeyClick();
                setCmdInput(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
                  e.preventDefault();
                  const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
                  setHistoryIdx(next);
                  setCmdInput(cmdHistory[next]);
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  const next = historyIdx - 1;
                  setHistoryIdx(next);
                  setCmdInput(next >= 0 ? cmdHistory[next] : '');
                }
              }}
              placeholder="Preview demo command (help, nmap, volatility, status, clear)..."
              aria-label="Simulated demo shell command prompt"
              className="w-full rounded-lg border border-outline-variant/30 bg-surface-container px-3 py-2 font-code-md text-xs text-on-surface placeholder-outline focus:border-primary-container focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-primary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase"
            >
              Preview
            </button>
          </form>
        </div>

        {/* Educational Network Architecture Diagram (Demo) */}
        <div className="flex flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-low p-5 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <span className="font-label-xs text-label-xs text-primary-container">
                  ILLUSTRATIVE ARCHITECTURE DIAGRAM (DEMO)
                </span>
                <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Inspect Typical Enterprise Lab Roles
                </h2>
              </div>
            </div>

            <svg
              viewBox="0 0 700 245"
              role="img"
              aria-label="Illustrative Enterprise Security Topology Diagram"
              className="w-full rounded-xl border border-outline-variant/20 bg-surface-container-lowest"
            >
              <line x1="90" y1="120" x2="260" y2="55" stroke="#3a494b" strokeWidth="2" />
              <line x1="90" y1="120" x2="260" y2="185" stroke="#3a494b" strokeWidth="2" />
              <line x1="260" y1="55" x2="450" y2="120" stroke="#00f3ff" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="260" y1="185" x2="450" y2="120" stroke="#16ff9e" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="450" y1="120" x2="620" y2="55" stroke="#f1d1ff" strokeWidth="1.5" />
              <line x1="450" y1="120" x2="620" y2="185" stroke="#ffb4ab" strokeWidth="1.5" />

              {TOPOLOGY_NODES.map((node) => {
                const isSel = selectedNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => {
                      soundEngine.playKeyClick();
                      setSelectedNode(node);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSel ? 24 : 18}
                      fill="#191c21"
                      stroke={node.color}
                      strokeWidth={isSel ? 3 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 34}
                      textAnchor="middle"
                      fill="#e2e2ea"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Topology Node Reference Card */}
          <div className="mt-4 rounded-xl border border-outline-variant/30 bg-surface-container p-4">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-base font-bold text-on-surface">
                {selectedNode.label}
              </span>
              <span className="rounded bg-primary-container/15 px-2 py-0.5 font-label-xs text-label-xs text-primary-container">
                DEMO ROLE
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 font-code-md text-xs text-on-surface-variant">
              <div>Sample IP: {selectedNode.ip}</div>
              <div>Typical OS: {selectedNode.os}</div>
            </div>
            <div className="mt-1 font-body-sm text-xs text-outline">
              Architecture Role: {selectedNode.role}
            </div>
            <button
              type="button"
              onClick={() => executeCommand(`nmap -sV ${selectedNode.ip}`)}
              className="mt-3 w-full rounded-lg border border-primary-container/40 bg-primary-container/15 py-2 font-label-xs text-label-xs text-primary-container uppercase hover:bg-primary-container/25"
            >
              Preview Sample Nmap Output ({selectedNode.ip})
            </button>
          </div>
        </div>
      </div>

      {/* Simulated SOC Alert Stream Example */}
      <div className="mt-12 rounded-2xl border border-error/30 bg-surface-container-low p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                streamPaused ? 'bg-outline' : 'animate-ping bg-error'
              }`}
            />
            <span className="font-label-md text-label-md text-error uppercase">
              SIMULATED SOC TELEMETRY EXAMPLES (DEMO FEED)
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick();
              setStreamPaused((p) => !p);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-outline-variant/40 bg-surface-container px-3.5 py-1.5 font-label-xs text-label-xs text-on-surface uppercase hover:border-primary-container"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[15px]">
              {streamPaused ? 'play_arrow' : 'pause'}
            </span>
            <span>{streamPaused ? 'Start Demo Feed' : 'Pause Demo Feed'}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {alerts.map((al) => (
            <div
              key={al.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-outline-variant/25 bg-surface-container-lowest p-3.5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`rounded px-2 py-0.5 font-label-xs text-label-xs font-bold ${
                    al.severity === 'CRITICAL'
                      ? 'bg-error-container/40 text-error'
                      : al.severity === 'HIGH'
                        ? 'bg-tertiary-container/20 text-tertiary-fixed'
                        : 'bg-primary-container/15 text-primary-container'
                  }`}
                >
                  {al.severity}
                </span>
                <div>
                  <div className="font-body-sm text-sm font-semibold text-on-surface">
                    {al.title}
                  </div>
                  <div className="font-code-md text-[11px] text-outline">
                    {al.source} | NODE: {al.node} | MITRE: {al.mitre}
                  </div>
                </div>
              </div>
              <span className="font-code-md text-xs text-secondary-fixed">{al.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Inline Full Disclaimer Reference */}
      <div className="mt-8 rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6">
        <h3 className="font-headline-sm text-base font-bold text-on-surface">
          {DISCLAIMER_TITLE}
        </h3>
        <div className="mt-2 space-y-1.5 font-body-sm text-xs text-on-surface-variant">
          {DISCLAIMER_PARAGRAPHS.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>

      <DisclaimerModal
        open={disclaimerModalOpen}
        requireAcknowledge={!disclaimerAck}
        onAcknowledge={handleAcknowledgeDisclaimer}
        onClose={() => setDisclaimerModalOpen(false)}
      />
    </div>
  );
}
