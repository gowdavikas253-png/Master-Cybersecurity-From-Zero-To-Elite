import { PracticePlatform, RangeScenario, ThreatAlert } from '../types/cyber';

export const SCENARIO_IMAGES = {
  adForest: '/src/assets/images/ad_forest_scenario_1795945711375.jpg',
  ransomware: '/src/assets/images/ransomware_dfir_scenario_1795945709753.jpg',
  apiBreach: '/src/assets/images/api_breach_scenario_1795945710863.jpg',
  cloudIam: '/src/assets/images/cloud_iam_scenario_1795945712091.jpg',
  scadaOt: '/src/assets/images/scada_ot_scenario_1795945713012.jpg',
};

export const PRACTICE_PLATFORMS: PracticePlatform[] = [
  {
    id: 'plat-thm',
    name: 'TryHackMe',
    badge: 'PRIMARY RECOMMENDATION // GUIDED BROWSER LABS',
    focus: 'AD, DFIR, SOC, Cloud & Beginner Paths',
    description:
      'Browser-based real AttackBox VMs, guided step-by-step rooms, Active Directory networks, and DFIR/SOC learning paths ideal for zero-to-practitioner training.',
    url: 'https://tryhackme.com',
    primary: true,
    cost: 'Free + Premium Rooms',
  },
  {
    id: 'plat-portswigger',
    name: 'PortSwigger Web Security Academy',
    badge: '100% FREE // APPSEC GOLD STANDARD',
    focus: 'API Testing, BOLA/IDOR, Auth, SQLi & XSS',
    description:
      'Live vulnerable web and API applications spun up free in the cloud by the creators of Burp Suite — unmatched for real HTTP and API exploitation practice.',
    url: 'https://portswigger.net/web-security',
    cost: '100% Free',
  },
  {
    id: 'plat-htb',
    name: 'Hack The Box Academy & Starting Point',
    badge: 'CHALLENGE LABS // OFFENSIVE & DEFENSIVE',
    focus: 'Starting Point Boxes, CBBH, CPTS & CDSA Modules',
    description:
      'Realistic target machines, structured academy modules, and SOC/Red Team skill paths once you have foundational networking and Linux comfort.',
    url: 'https://academy.hackthebox.com',
    cost: 'Free Starting Point + Paid Tiers',
  },
  {
    id: 'plat-otw',
    name: 'OverTheWire Wargames',
    badge: '100% FREE // TERMINAL FUNDAMENTALS',
    focus: 'Linux CLI (Bandit), Web (Natas) & Binary Basics',
    description:
      'Classic SSH-based wargames that build genuine command-line muscle memory, file permissions knowledge, and foundational web security intuition.',
    url: 'https://overthewire.org/wargames/',
    cost: '100% Free',
  },
  {
    id: 'plat-plab',
    name: 'PentesterLab',
    badge: 'HANDS-ON // CODE & WEB EXPLOITATION',
    focus: 'JWT, Serialization, API Flaws & Code Review',
    description:
      'Focused, real-world web vulnerability and source-code review labs teaching how authentication, authorization, and API bugs happen in production code.',
    url: 'https://pentesterlab.com/exercises',
    cost: 'Free Exercises + Pro',
  },
];

export const RANGE_SCENARIOS: RangeScenario[] = [
  {
    id: 'scen-ad',
    category: 'red',
    badge: 'RED TEAM // HARD',
    badgeStyle: 'error',
    title: 'Active Directory Forest Takeover',
    desc: 'Study Kerberos ticket harvesting, unconstrained delegation, BloodHound path mapping, and Active Directory lateral movement on real external lab networks.',
    ip: '10.240.12.10 (Demo)',
    difficulty: 'Hard',
    duration: '120 mins',
    mitre: 'T1558.003',
    imageUrl: SCENARIO_IMAGES.adForest,
    fallbackIcon: 'account_tree',
    fallbackGradient: 'from-error-container/40 via-surface-container-low to-surface-container-lowest',
    command: 'demo-preview --scenario "Active Directory Forest Takeover" --target 10.240.12.10',
    realLabs: [
      {
        label: 'TryHackMe: Active Directory Basics',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/room/winadbasics',
        tier: 'Freemium',
      },
      {
        label: 'TryHackMe: Attacking Kerberos',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/room/attackingkerberos',
        tier: 'Freemium',
      },
      {
        label: 'GOAD: Game of Active Directory (Local AD Lab)',
        platform: 'GitHub / Self-Hosted',
        url: 'https://github.com/Orange-Cyberdefense/GOAD',
        tier: 'Open Source',
      },
    ],
  },
  {
    id: 'scen-dfir',
    category: 'dfir',
    badge: 'DFIR // EXPERT',
    badgeStyle: 'emerald',
    title: 'Enterprise Ransomware Triage',
    desc: 'Practice real Volatility RAM capture forensics, suspicious Windows process triage, and artifact recovery using dedicated DFIR learning labs.',
    ip: '10.240.12.99 (Demo)',
    difficulty: 'Expert',
    duration: '150 mins',
    mitre: 'T1486',
    imageUrl: SCENARIO_IMAGES.ransomware,
    fallbackIcon: 'biotech',
    fallbackGradient: 'from-secondary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'demo-preview --scenario "Enterprise Ransomware Triage" --target 10.240.12.99',
    realLabs: [
      {
        label: 'TryHackMe: Volatility Memory Forensics',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/room/volatility',
        tier: 'Freemium',
      },
      {
        label: 'TryHackMe: Investigating Windows',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/room/investigatingwindows',
        tier: 'Free',
      },
      {
        label: 'TryHackMe: SOC & DFIR Learning Paths',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/r/hacktivities?tab=paths',
        tier: 'Freemium',
      },
    ],
  },
  {
    id: 'scen-api',
    category: 'red',
    badge: 'APPSEC // MEDIUM',
    badgeStyle: 'cyan',
    title: 'OWASP API Breach & BOLA',
    desc: 'Exploit real live vulnerable APIs, mass assignment, and Broken Object Level Authorization (IDOR/BOLA) flaws inside PortSwigger’s free cloud labs.',
    ip: '10.240.12.105 (Demo)',
    difficulty: 'Medium',
    duration: '75 mins',
    mitre: 'T1190',
    imageUrl: SCENARIO_IMAGES.apiBreach,
    fallbackIcon: 'webhook',
    fallbackGradient: 'from-primary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'demo-preview --scenario "OWASP API Breach & BOLA" --target 10.240.12.105',
    realLabs: [
      {
        label: 'PortSwigger: API Testing Interactive Labs',
        platform: 'PortSwigger Academy',
        url: 'https://portswigger.net/web-security/api-testing',
        tier: 'Free',
      },
      {
        label: 'PortSwigger: Access Control & BOLA / IDOR Labs',
        platform: 'PortSwigger Academy',
        url: 'https://portswigger.net/web-security/access-control',
        tier: 'Free',
      },
    ],
  },
  {
    id: 'scen-cloud',
    category: 'cloud',
    badge: 'CLOUD // HARD',
    badgeStyle: 'purple',
    title: 'Cloud IAM Privilege Escalation',
    desc: 'Train on real AWS IAM enumeration, PassRole abuse, IMDS exposure, and multi-cloud misconfiguration scenarios on specialized cloud labs.',
    ip: '10.240.12.204 (Demo)',
    difficulty: 'Hard',
    duration: '90 mins',
    mitre: 'T1078.004',
    imageUrl: SCENARIO_IMAGES.cloudIam,
    fallbackIcon: 'cloud_sync',
    fallbackGradient: 'from-tertiary-container/25 via-surface-container-low to-surface-container-lowest',
    command: 'demo-preview --scenario "Cloud IAM Privilege Escalation" --target 10.240.12.204',
    realLabs: [
      {
        label: 'PwnedLabs: AWS IAM Attack & Defense Labs',
        platform: 'PwnedLabs',
        url: 'https://pwnedlabs.io/labs',
        tier: 'Freemium',
      },
      {
        label: 'CloudGoat: Vulnerable-by-Design AWS Scenarios',
        platform: 'Rhino Security Labs',
        url: 'https://github.com/RhinoSecurityLabs/cloudgoat',
        tier: 'Open Source',
      },
      {
        label: 'TryHackMe: Cloud Security Rooms',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/r/hacktivities',
        tier: 'Freemium',
      },
    ],
  },
  {
    id: 'scen-scada',
    category: 'ot',
    badge: 'ICS/OT // EXPERT',
    badgeStyle: 'error',
    title: 'Industrial SCADA Modbus Interception',
    desc: 'Learn PLC telemetry, Modbus TCP concepts, and operational technology defense through dedicated ICS/OT rooms and government training curricula.',
    ip: '10.240.12.80 (Demo)',
    difficulty: 'Expert',
    duration: '110 mins',
    mitre: 'T0855',
    imageUrl: SCENARIO_IMAGES.scadaOt,
    fallbackIcon: 'precision_manufacturing',
    fallbackGradient: 'from-error-container/30 via-surface-container-low to-surface-container-lowest',
    command: 'demo-preview --scenario "Industrial SCADA Modbus Interception" --target 10.240.12.80',
    availabilityNote:
      'Public free ICS/OT virtual labs are limited compared to web or AD labs. Start with TryHackMe’s Attacking ICS Plant room and CISA’s free ICS training portal.',
    realLabs: [
      {
        label: 'TryHackMe: Attacking ICS Plant #1',
        platform: 'TryHackMe',
        url: 'https://tryhackme.com/room/attackingics1',
        tier: 'Freemium',
      },
      {
        label: 'CISA: Official ICS Cybersecurity Training',
        platform: 'CISA.gov',
        url: 'https://www.cisa.gov/resources-tools/training/ics-training',
        tier: 'Free',
      },
    ],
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
