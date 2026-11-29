import { RangeScenario, ThreatAlert } from '../types/cyber';

export const SCENARIO_IMAGES = {
  adForest:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDsKD8u3xapaXrtG9C52Spki00Pzf4t2IIHIXAfR2Er7p1YNQUtikonLRCmdRZLGetGIfH0iZbOnlL3jPmBREK2nV322Ql9J5z5EEOyEH4XwFsNMwY_lJnnVDCH76wHUTscmpyiysTQyXM5aQQJKngP2_qqnzBkvn9wRm_6nULkUVAanZJt0RMweffOqQrazo53G52hrGKbAiO6uXYTap4HfPf06KarO70Imr592rA',
  ransomware:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCjRq3EQp-iZJO6jjLeHydc5-cuqyvniKtSzm4l_LWt4c0QzeYxqid_q4GHvyh4JHRoTRmgDTJ8CwWyMFHAUM2hvnY7BwHdv23rPM-zeGoufdt_eZPA1pkRhpBypdFw3RqX2ZGLfUFVoxhL0scQrEaNs3i4vGDB5vHXPfn-qjwf0evhirmng5BiiDvkGyC9FfY3wVKHXINZ0tmgsNw79UHr1HUxTiPUGfNoIbRc4yI',
  apiBreach:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA235XnqdGS4FKX2P8MPWn4ai6O2Dh-6LYFRUAGv2n1AWZMVDr85a5RlXAceGEr2l3YB34_mMDSMBBNekgwsBYaWgdauhOrmLr8oh3ifnfVTZLmYJZgms2TJl116cH6Pd_CdYYzR6dMNXjPDSDRNIAZ1Wqt03rKgxDN64OTrwOPKg0XR1WwMFC_051VFd1N6eAzL_DZun57VdEiKrxmNoI0DmVLD_Pbgv_Tzqzgx_w',
};

export const RANGE_SCENARIOS: RangeScenario[] = [
  {
    id: 'scen-ad',
    category: 'red',
    badge: 'RED TEAM // HARD',
    badgeStyle: 'error',
    title: 'Active Directory Forest Takeover',
    desc: 'Exploit unconstrained delegation, harvest KRBTGT ticket hashes via Kerberoasting, and pivot laterally across forest trusts using BloodHound.',
    ip: '10.240.12.10',
    difficulty: 'Hard',
    duration: '120 mins',
    mitre: 'T1558.003',
    imageUrl: SCENARIO_IMAGES.adForest,
    fallbackIcon: 'account_tree',
    fallbackGradient: 'from-error-container/40 via-surface-container-low to-surface-container-lowest',
    command: 'provision-scenario --target "Active Directory Forest Takeover" --ip 10.240.12.10',
  },
  {
    id: 'scen-dfir',
    category: 'dfir',
    badge: 'DFIR // EXPERT',
    badgeStyle: 'emerald',
    title: 'Enterprise Ransomware Triage',
    desc: 'Analyze infected Volatility RAM captures, trace patient-zero SMB drops, decrypt custom payload droppers, and recover cryptographic C2 keys.',
    ip: '10.240.12.99',
    difficulty: 'Expert',
    duration: '150 mins',
    mitre: 'T1486',
    imageUrl: SCENARIO_IMAGES.ransomware,
    fallbackIcon: 'biotech',
    fallbackGradient: 'from-secondary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'provision-scenario --target "Enterprise Ransomware Triage" --ip 10.240.12.99',
  },
  {
    id: 'scen-api',
    category: 'red',
    badge: 'APPSEC // MEDIUM',
    badgeStyle: 'cyan',
    title: 'OWASP API Breach & BOLA',
    desc: 'Intercept JWT authentication flows, tamper GraphQL mutations, chain broken object-level authorization flaws, and exfiltrate sensitive PII tokens.',
    ip: '10.240.12.105',
    difficulty: 'Medium',
    duration: '75 mins',
    mitre: 'T1190',
    imageUrl: SCENARIO_IMAGES.apiBreach,
    fallbackIcon: 'webhook',
    fallbackGradient: 'from-primary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'provision-scenario --target "OWASP API Breach & BOLA" --ip 10.240.12.105',
  },
  {
    id: 'scen-cloud',
    category: 'cloud',
    badge: 'CLOUD // HARD',
    badgeStyle: 'purple',
    title: 'Cloud IAM Privilege Escalation',
    desc: 'Abuse misconfigured EC2 instance metadata (IMDSv2) tokens, assume cross-account IAM roles, and escape restricted Kubernetes pod namespaces.',
    ip: '10.240.12.204',
    difficulty: 'Hard',
    duration: '90 mins',
    mitre: 'T1078.004',
    fallbackIcon: 'cloud_sync',
    fallbackGradient: 'from-tertiary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'provision-scenario --target "Cloud IAM Privilege Escalation" --ip 10.240.12.204',
  },
  {
    id: 'scen-scada',
    category: 'ot',
    badge: 'ICS/OT // EXPERT',
    badgeStyle: 'error',
    title: 'Industrial SCADA Modbus Interception',
    desc: 'Monitor PLC telemetry frames on port 502, inject rogue Modbus coil-write frames, and write preventative Suricata rules to protect turbine safety limits.',
    ip: '10.240.12.80',
    difficulty: 'Expert',
    duration: '110 mins',
    mitre: 'T0855',
    fallbackIcon: 'precision_manufacturing',
    fallbackGradient: 'from-error-container/30 via-surface-container-low to-surface-container-lowest',
    command: 'provision-scenario --target "Industrial SCADA Modbus Interception" --ip 10.240.12.80',
  },
];

export const INITIAL_THREAT_STREAM: ThreatAlert[] = [
  {
    id: 'al-1',
    time: '04:15:12 UTC',
    severity: 'CRITICAL',
    title: 'ET EXPLOIT Kerberoasting AS-REQ RC4 Ticket Harvest',
    source: '10.240.12.5 -> 10.240.12.10:88',
    node: 'DC-01',
    mitre: 'T1558.003',
  },
  {
    id: 'al-2',
    time: '04:14:48 UTC',
    severity: 'HIGH',
    title: 'Suricata Anomaly: Cobalt Strike Malleable Beacon Jitter < 4%',
    source: '10.240.12.99 -> 198.51.100.42:443',
    node: 'FIN-WS-09',
    mitre: 'T1071.001',
  },
  {
    id: 'al-3',
    time: '04:13:20 UTC',
    severity: 'HIGH',
    title: 'IMDSv2 Metadata Token Queried from Unprivileged Container',
    source: '10.240.12.204 -> 169.254.169.254:80',
    node: 'CLOUD-IAM',
    mitre: 'T1552.005',
  },
  {
    id: 'al-4',
    time: '04:12:04 UTC',
    severity: 'MEDIUM',
    title: 'Modbus TCP Write Single Coil Function Code 0x05 Anomaly',
    source: '10.240.12.18 -> 10.240.12.80:502',
    node: 'PLC-04',
    mitre: 'T0855',
  },
];

export interface TopologyNode {
  id: string;
  label: string;
  ip: string;
  role: string;
  status: 'ONLINE' | 'TARGETED' | 'CONTAINED';
  os: string;
  x: number;
  y: number;
  color: string;
}

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'KALI-01',
    label: 'KALI-01 (Operator)',
    ip: '10.240.12.5',
    role: 'Attack Pivot / Bastion',
    status: 'ONLINE',
    os: 'Kali Linux 2025.1',
    x: 90,
    y: 120,
    color: '#00f3ff',
  },
  {
    id: 'DC-01',
    label: 'DC-01 (Forest Root)',
    ip: '10.240.12.10',
    role: 'Active Directory & AD CS',
    status: 'TARGETED',
    os: 'Windows Server 2022',
    x: 260,
    y: 55,
    color: '#ffb4ab',
  },
  {
    id: 'API-GW',
    label: 'API-GW (Microservices)',
    ip: '10.240.12.105',
    role: 'GraphQL / OAuth Gateway',
    status: 'TARGETED',
    os: 'Ubuntu 24.04 LTS',
    x: 260,
    y: 185,
    color: '#6ff6ff',
  },
  {
    id: 'SIEM-01',
    label: 'SIEM-01 (SOC Core)',
    ip: '10.240.12.20',
    role: 'Splunk / Suricata / Zeek',
    status: 'ONLINE',
    os: 'Debian 12 Hardened',
    x: 450,
    y: 120,
    color: '#16ff9e',
  },
  {
    id: 'CLOUD-IAM',
    label: 'CLOUD-IAM (K8s Node)',
    ip: '10.240.12.204',
    role: 'EKS Cluster & Vault',
    status: 'ONLINE',
    os: 'Bottlerocket OS',
    x: 620,
    y: 55,
    color: '#f1d1ff',
  },
  {
    id: 'PLC-04',
    label: 'PLC-04 (SCADA OT)',
    ip: '10.240.12.80',
    role: 'Modbus TCP Controller',
    status: 'CONTAINED',
    os: 'VxWorks RTOS',
    x: 620,
    y: 185,
    color: '#ffb4ab',
  },
];
