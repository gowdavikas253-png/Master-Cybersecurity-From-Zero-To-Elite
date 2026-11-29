import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  INITIAL_THREAT_STREAM,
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
    text: 'KATAKSH CYBER RANGE HYPERVISOR v4.2 // ENCLAVE [10.240.12.0/24] READY',
  },
  {
    id: 'init-2',
    type: 'info',
    text: 'Type "help" for available commands, or click Quick Tactical Dispatch buttons above.',
  },
  {
    id: 'init-3',
    type: 'success',
    text: '[OK] Bastion KALI-01 connected via WireGuard tunnel (latency: 4ms).',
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
  const [streamPaused, setStreamPaused] = useState(false);

  const [credsModalOpen, setCredsModalOpen] = useState(false);
  const [teardownModalOpen, setTeardownModalOpen] = useState(false);

  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);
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

  // Keyboard shortcuts 1-5 launch scenarios when not typing in inputs
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.key >= '1' && e.key <= '5' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const idx = Number(e.key) - 1;
        const scen = RANGE_SCENARIOS[idx];
        if (scen) {
          e.preventDefault();
          launchScenario(scen);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Live DEFCON-3 telemetry heartbeat when not paused
  useEffect(() => {
    if (streamPaused) return;
    const pool: Omit<ThreatAlert, 'id' | 'time'>[] = [
      {
        severity: 'HIGH',
        title: 'Suspicious PowerShell EncodedCommand Base64 Execution',
        source: '10.240.12.10 -> LSASS Memory',
        node: 'DC-01',
        mitre: 'T1059.001',
      },
      {
        severity: 'CRITICAL',
        title: 'Golden Ticket TGT Lifetime Anomaly Detected (10 Years)',
        source: '10.240.12.5 -> 10.240.12.10:88',
        node: 'DC-01',
        mitre: 'T1558.001',
      },
      {
        severity: 'MEDIUM',
        title: 'GraphQL Introspection Enumeration Burst Blocked',
        source: '198.51.100.77 -> 10.240.12.105:443',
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
          text: 'KATAKSH SHELL BUFFER CLEARED // READY FOR COMMANDS (type "help")',
        },
      ]);
      return;
    }

    appendLines([{ type: 'command', text: `operator@kali-01:~# ${trimmed}` }]);

    if (cmd === 'help') {
      soundEngine.playCommandExecute();
      appendLines([
        {
          type: 'cyan',
          text: 'AVAILABLE SHELL COMMANDS: nmap, hydra, msfconsole, volatility, suricata, mitre-lookup, status, matrix, cve, whoami, audio, clear, help',
        },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      soundEngine.playSuccess();
      appendLines([
        { type: 'info', text: 'uid=0(operator) gid=0(kataksh-red) groups=0(enclave-admin)' },
      ]);
      return;
    }

    if (cmd === 'status') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'success',
          text: `ENCLAVE STATUS: ONLINE | ACTIVE LAB: ${activeScenarioTitle} | NODES ONLINE: ${TOPOLOGY_NODES.length}/6`,
        },
      ]);
      return;
    }

    if (cmd === 'nmap') {
      soundEngine.playCommandExecute();
      const targetIp = arg.match(/\d+\.\d+\.\d+\.\d+/)?.[0] ?? selectedNode.ip;
      appendLines([
        { type: 'info', text: `Starting Nmap 7.95 scan against ${targetIp}...` },
        {
          type: 'success',
          text: `PORT 22/tcp open ssh | PORT 88/tcp open kerberos-sec | PORT 443/tcp open https | OS: ${selectedNode.os}`,
        },
      ]);
      return;
    }

    if (cmd === 'hydra') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'warn', text: '[HYDRA] Launching dictionary spray against 10.240.12.105:22...' },
        {
          type: 'success',
          text: '[22][ssh] host: 10.240.12.105  login: svc_deploy  password: Winter2025!LabPass',
        },
      ]);
      return;
    }

    if (cmd === 'msfconsole') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'cyan', text: '=[ metasploit v6.4.18-dev // kataksh-enclave ]=' },
        {
          type: 'success',
          text: '[*] Meterpreter session 1 opened (10.240.12.5:4444 -> 10.240.12.10:49812)',
        },
      ]);
      return;
    }

    if (cmd === 'volatility') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'info', text: 'Volatility 3 Framework // Running windows.pslist.PsList...' },
        {
          type: 'error',
          text: 'PID 4180 | svchost_inject.exe | PPID 1024 | [!] Unbacked RWX memory region detected!',
        },
      ]);
      return;
    }

    if (cmd === 'suricata') {
      soundEngine.playCommandExecute();
      appendLines([
        { type: 'cyan', text: 'Loading /etc/suricata/rules/kataksh-emerging.rules...' },
        {
          type: 'success',
          text: '[PASS] 1,420 detection signatures validated. 0 syntax errors. Live IDS armed.',
        },
      ]);
      return;
    }

    if (cmd === 'mitre-lookup') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'cyan',
          text: `MITRE ATT&CK ${arg || 'T1558.003'}: Kerberoasting / Credential Access -> Mitigate via gMSA & AES-256 Kerberos encryption.`,
        },
      ]);
      return;
    }

    if (cmd === 'cve') {
      soundEngine.playCommandExecute();
      appendLines([
        {
          type: 'warn',
          text: 'CVE-2025-21910 [CVSS 9.1 CRITICAL] // Unauthenticated SSRF in Container API Gateway.',
        },
      ]);
      return;
    }

    if (cmd === 'matrix') {
      soundEngine.playSuccess();
      appendLines([
        {
          type: 'cyan',
          text: '01001011 01000001 01010100 01000001 01001011 01010011 01001000 // NEURAL LINK SYNCED',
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

    if (cmd === 'provision-scenario') {
      soundEngine.playSuccess();
      appendLines([
        { type: 'success', text: `[PROVISIONED] Isolated enclave target deployed: ${arg || activeScenarioTitle}` },
      ]);
      return;
    }

    soundEngine.playError();
    appendLines([
      {
        type: 'error',
        text: `bash: ${cmd}: command not found. Type "help" for supported range utilities.`,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(cmdInput);
    setCmdInput('');
  };

  const launchScenario = (scen: RangeScenario) => {
    soundEngine.playSuccess();
    setActiveScenarioTitle(scen.title);
    executeCommand(scen.command);
    const matchedNode = TOPOLOGY_NODES.find((n) => n.ip === scen.ip);
    if (matchedNode) setSelectedNode(matchedNode);
    onNotify(`Provisioned sandbox "${scen.title}" (${scen.ip}).`, 'emerald');
  };

  const handleTeardownConfirm = () => {
    soundEngine.playClear();
    setTeardownModalOpen(false);
    setTerminalLines([
      {
        id: `purge-${Date.now()}`,
        type: 'warn',
        text: '[HYPERVISOR] All ephemeral VMs torn down and reset to clean snapshot.',
      },
    ]);
    onNotify('All Cyber Range enclaves purged and reset to clean state.', 'cyan');
  };

  const filteredScenarios = useMemo(() => {
    if (scenarioFilter === 'all') return RANGE_SCENARIOS;
    return RANGE_SCENARIOS.filter((s) => s.category === scenarioFilter);
  }, [scenarioFilter]);

  return (
    <div className="mx-auto max-w-[1440px] px-margin-mobile py-space-xl md:px-margin">
      {/* Top Range HUD Bar */}
      <div className="mb-8 flex flex-col justify-between gap-5 rounded-2xl border border-primary-container/30 bg-surface-container-low p-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 font-label-xs text-label-xs text-secondary-fixed">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-container" />
            <span>HYPERVISOR NODE #09 // ACTIVE SCENARIO: {activeScenarioTitle.toUpperCase()}</span>
          </div>
          <h1 className="mt-2 font-headline-xl text-headline-xl text-on-surface">
            Virtual Cyber Range &amp; Tactical Terminal
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => launchScenario(RANGE_SCENARIOS[0])}
            className="flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2.5 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              play_arrow
            </span>
            <span>Provision Fresh Sandbox</span>
          </button>

          <button
            type="button"
            onClick={() => setCredsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-secondary-container/40 bg-secondary-container/10 px-4 py-2.5 font-label-xs text-label-xs text-secondary-fixed uppercase hover:bg-secondary-container/20"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              vpn_key
            </span>
            <span>SSH / WireGuard Keys</span>
          </button>

          <button
            type="button"
            onClick={() => setTeardownModalOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-error/40 bg-error-container/20 px-4 py-2.5 font-label-xs text-label-xs text-error uppercase hover:bg-error-container/35"
          >
            <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
              delete_sweep
            </span>
            <span>Teardown Enclaves</span>
          </button>
        </div>
      </div>

      {/* Main Split Deck: Terminal + Topology SVG */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Interactive Terminal */}
        <div className="flex flex-col rounded-2xl border border-primary-container/35 bg-surface-container-lowest p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/25 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-error" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary-container" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary-container" />
              <span className="ml-2 font-label-xs text-label-xs text-primary-container">
                OPERATOR@KALI-01 // 10.240.12.5
              </span>
            </div>
            <span className="font-label-xs text-[10px] text-outline">
              KEYS 1–5 LAUNCH SCENARIOS
            </span>
          </div>

          {/* Quick Tactical Dispatch Buttons */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { label: 'nmap', cmd: `nmap -sV ${selectedNode.ip}` },
              { label: 'hydra', cmd: 'hydra -l svc_deploy -P rockyou.txt ssh://10.240.12.105' },
              { label: 'msfconsole', cmd: 'msfconsole -q' },
              { label: 'volatility', cmd: 'volatility -f memdump.raw windows.pslist' },
              { label: 'suricata', cmd: 'suricata -T' },
              { label: 'mitre-lookup', cmd: 'mitre-lookup T1558.003' },
              { label: 'status', cmd: 'status' },
              { label: 'cve', cmd: 'cve' },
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
              operator@kali-01:~#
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
              placeholder="Enter command (nmap, hydra, volatility, status, clear)..."
              aria-label="Cyber Range shell command prompt"
              className="w-full rounded-lg border border-outline-variant/30 bg-surface-container px-3 py-2 font-code-md text-xs text-on-surface placeholder-outline focus:border-primary-container focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-primary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase"
            >
              Exec
            </button>
          </form>
        </div>

        {/* Interactive SVG Enclave Topology */}
        <div className="flex flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-low p-5 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <span className="font-label-xs text-label-xs text-primary-container">
                  ENCLAVE NETWORK TOPOLOGY
                </span>
                <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                  Click Any Node To Inspect &amp; Scan
                </h2>
              </div>
            </div>

            <svg
              viewBox="0 0 700 245"
              role="img"
              aria-label="Enclave Network Topology Graph"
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

          {/* Selected Topology Node Inspector */}
          <div className="mt-4 rounded-xl border border-outline-variant/30 bg-surface-container p-4">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-base font-bold text-on-surface">
                {selectedNode.label}
              </span>
              <span className="rounded bg-primary-container/15 px-2 py-0.5 font-label-xs text-label-xs text-primary-container">
                {selectedNode.status}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 font-code-md text-xs text-on-surface-variant">
              <div>IP: {selectedNode.ip}</div>
              <div>OS: {selectedNode.os}</div>
            </div>
            <div className="mt-1 font-body-sm text-xs text-outline">
              Role: {selectedNode.role}
            </div>
            <button
              type="button"
              onClick={() => executeCommand(`nmap -sV ${selectedNode.ip}`)}
              className="mt-3 w-full rounded-lg border border-primary-container/40 bg-primary-container/15 py-2 font-label-xs text-label-xs text-primary-container uppercase hover:bg-primary-container/25"
            >
              Run Nmap Fingerprint on {selectedNode.ip}
            </button>
          </div>
        </div>
      </div>

      {/* Scenario Gauntlets Grid */}
      <div className="mt-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label-xs text-label-xs text-error uppercase">
              ISOLATED SCENARIO GAUNTLETS // PRESS 1–5 TO DEPLOY
            </span>
            <h2 className="mt-1 font-headline-lg text-headline-lg text-on-surface">
              Deploy Live Attack &amp; Defense Labs
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All (5)' },
                { id: 'red', label: 'Red Team' },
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
                </div>

                <div className="mt-4 space-y-3 border-t border-outline-variant/20 pt-3">
                  <div className="flex flex-wrap justify-between gap-2 font-code-md text-[11px] text-outline">
                    <span>TARGET: {scen.ip}</span>
                    <span>MITRE: {scen.mitre}</span>
                    <span>{scen.duration}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchScenario(scen)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-4 py-2.5 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">
                      rocket_launch
                    </span>
                    <span>Launch VM Sandbox</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live DEFCON-3 Threat Stream */}
      <div className="mt-12 rounded-2xl border border-error/30 bg-surface-container-low p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                streamPaused ? 'bg-outline' : 'animate-ping bg-error'
              }`}
            />
            <span className="font-label-md text-label-md text-error uppercase">
              LIVE DEFCON-3 THREAT TELEMETRY STREAM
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
            <span>{streamPaused ? 'Resume Stream' : 'Pause Stream'}</span>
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

      {/* SSH / WireGuard Credentials Modal */}
      {credsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 px-4 backdrop-blur-md"
          onClick={() => setCredsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-secondary-container/40 bg-surface-container-low p-6 shadow-[0_0_40px_rgba(22,255,158,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Enclave Bastion Credentials &amp; WireGuard Profile
              </h3>
              <button
                type="button"
                aria-label="Close credentials modal"
                onClick={() => setCredsModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <span aria-hidden="true" className="material-symbols-outlined select-none">
                  close
                </span>
              </button>
            </div>
            <div className="mt-4 space-y-3 font-code-md text-xs">
              <div className="rounded-lg border border-outline-variant/25 bg-surface-container-lowest p-3">
                <div className="text-outline">SSH BASTION COMMAND</div>
                <div className="mt-1 text-primary-container">
                  ssh operator@10.240.12.5 -p 2222
                </div>
              </div>
              <div className="rounded-lg border border-outline-variant/25 bg-surface-container-lowest p-3">
                <div className="text-outline">WIREGUARD ENCLAVE ENDPOINT</div>
                <div className="mt-1 text-secondary-fixed">
                  vpn.kataksh-range.internal:51820 // AllowedIPs = 10.240.12.0/24
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText('ssh operator@10.240.12.5 -p 2222');
                  } catch {
                    // ignore
                  }
                  soundEngine.playSuccess();
                  onNotify('SSH Bastion command copied to clipboard.', 'emerald');
                }}
                className="rounded-lg bg-secondary-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-secondary-fixed uppercase"
              >
                Copy SSH Command
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teardown Confirmation Modal */}
      {teardownModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 px-4 backdrop-blur-md"
          onClick={() => setTeardownModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-error/45 bg-surface-container-low p-6"
          >
            <div className="flex items-center gap-3 text-error">
              <span aria-hidden="true" className="material-symbols-outlined select-none text-2xl">
                warning
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Confirm Enclave Teardown
              </h3>
            </div>
            <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">
              This will immediately purge all active virtual machines and revert the enclave back
              to its clean baseline snapshot.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setTeardownModalOpen(false)}
                className="rounded-lg border border-outline-variant/40 px-4 py-2 font-label-xs text-label-xs text-on-surface-variant uppercase"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTeardownConfirm}
                className="rounded-lg bg-error-container px-4 py-2 font-label-xs text-label-xs font-bold text-on-error-container uppercase"
              >
                Confirm Purge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
