export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface CyHubPillar {
  index: string;
  title: string;
  summary: string;
  specTag: string;
}

export interface ProjectSpec {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  architectureOverview: string;
  pipelineSteps: {
    step: string;
    label: string;
    detail: string;
  }[];
  stack: string[];
  outcomes: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface AcademicMilestone {
  index: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  focus: string;
  statusTag: string;
  logoAlt: string;
}

export type SkillScope = 'PROFICIENT' | 'ACTIVELY STUDYING';

export interface SkillItem {
  name: string;
  detail: string;
  scope: SkillScope;
}

export interface SkillColumn {
  index: string;
  header: string;
  columnScope: SkillScope;
  items: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'COMPLETED';
  focus: string;
}

export const CONTACT_INFO = {
  name: 'Joshua S',
  email: 'joshuasolomonp.7@gmail.com',
  location: 'COIMBATORE / MADURAI, IN',
  github: 'https://github.com/joshuasolomonp7-cloud',
  linkedin: 'https://www.linkedin.com/in/joshua-s-a1ab37375',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: CONTACT_INFO.github,
    handle: 'joshuasolomonp7-cloud',
  },
  {
    label: 'LinkedIn',
    href: CONTACT_INFO.linkedin,
    handle: 'in/joshua-s-a1ab37375',
  },
  {
    label: 'Email',
    href: `mailto:${CONTACT_INFO.email}`,
    handle: CONTACT_INFO.email,
  },
];

export const CYHUB_PILLARS: CyHubPillar[] = [
  {
    index: '01',
    title: 'Interactive Cyber Arcade Labs',
    summary:
      'Browser-native security sandboxes covering Phish Catcher header forensics, SQLi query parsing visualization, and Firewall port-filtering drills.',
    specTag: 'CLIENT-SIDE SIMULATION ENGINE',
  },
  {
    index: '02',
    title: 'Vetted Specialist Marketplace & Escrow Workflows',
    summary:
      'Connects verified freelance security analysts and virtual CISOs with milestone-gated escrow engagements and structured 85/15 payout accounting.',
    specTag: 'ESCROW LEDGER // RBAC WORKFLOW',
  },
  {
    index: '03',
    title: 'Small-Business Security Intake Wizard',
    summary:
      'Guided vulnerability triage and fixed-scope starter assessment flow helping Indian MSMEs establish baseline hygiene, DPDP readiness, and rapid remediation.',
    specTag: 'MSME TRIAGE // DPDP 2023',
  },
];

export const CYHUB_URLS = {
  live: 'https://joshuasolomonp7-cloud.github.io/CyHub/',
  repo: 'https://github.com/joshuasolomonp7-cloud/CyHub',
};

export const CYHUB_PROJECT_SPEC: ProjectSpec = {
  id: 'cyhub',
  index: '01',
  title: 'CyHub',
  category: 'INTERACTIVE CYBER LABS & ESCROW SECURITY MARKETPLACE',
  status: 'FLAGSHIP SYSTEM',
  summary:
    'Two-sided cybersecurity learning platform, freelance specialist marketplace, and small-business security consulting application built with React 19, TypeScript, and Vite.',
  architectureOverview:
    'Bridges hands-on browser-based security defense labs for learners with milestone-gated escrow consulting workflows and DPDP Act 2023 readiness triage for Indian MSMEs.',
  pipelineSteps: [
    {
      step: '01',
      label: 'Phish Catcher Lab',
      detail:
        'Client-side RFC 822 email header forensics inspecting SPF/DKIM failures, lookalike typosquatting domains, and concealed executable attachments.',
    },
    {
      step: '02',
      label: 'SQLi Breach Sandbox',
      detail:
        'Interactive SQL query visualizer demonstrating tautology authentication bypasses and parameterized prepared statement remediation.',
    },
    {
      step: '03',
      label: 'Firewall Rule Builder & Escrow',
      detail:
        'Perimeter packet-filter hardening drills paired with an 85/15 specialist marketplace escrow workflow and MSME intake wizard.',
    },
  ],
  stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide Icons'],
  outcomes: [
    'Delivered three zero-backend browser cybersecurity simulations with SHA-256 credentialing.',
    'Grounded marketplace pricing and MSME starter bundles in N=131 primary field survey findings.',
    'Aligned triage templates with India DPDP Act 2023 and CERT-In 6-hour incident reporting readiness.',
  ],
  liveUrl: CYHUB_URLS.live,
  repoUrl: CYHUB_URLS.repo,
};

export const ADDITIONAL_PROJECTS: ProjectSpec[] = [
  {
    id: 'netshield-iot',
    index: '02',
    title: 'NetShield-IoT',
    category: 'WIRELESS NETWORK DEFENSE & RF TELEMETRY',
    status: 'PROTOTYPE // ARCHITECTURE',
    summary:
      'Hybrid wireless network optimization system combining an ESP32 promiscuous-mode RF radar, IEEE 802.11r roaming engine, and Port 53 DNS sinkhole.',
    architectureOverview:
      'Designed to monitor congested 2.4 GHz / 5 GHz environments for rogue access points, suboptimal RSSI handoffs, and malicious IoT DNS queries. ESP32 nodes capture 802.11 management frames in promiscuous mode and forward telemetry to a centralized policy engine controlling fast-BSS transition thresholds and local DNS sinkholing.',
    pipelineSteps: [
      {
        step: '01',
        label: 'ESP32 Promiscuous RF Radar',
        detail:
          'Captures beacon and probe frames via esp_wifi_set_promiscuous() to map channel utilization, BSSID noise floors, and unauthorized AP beacons.',
      },
      {
        step: '02',
        label: 'IEEE 802.11r Fast Roaming Engine',
        detail:
          'Evaluates client RSSI decay against dynamic hysteresis thresholds to trigger pre-authenticated BSS transitions without session drops.',
      },
      {
        step: '03',
        label: 'Port 53 DNS Sinkhole',
        detail:
          'Intercepts outbound UDP/TCP port 53 lookups from IoT endpoints, dropping known telemetry/C2 domains to 0.0.0.0 before external egress.',
      },
    ],
    stack: ['ESP32 (C/C++)', 'IEEE 802.11r', 'Promiscuous Mode', 'Port 53 DNS Sinkhole', 'Python Telemetry'],
    outcomes: [
      'Unified RF visibility across embedded sensor nodes and local DNS resolver logs.',
      'Eliminated silent C2/tracker DNS resolution for unmanaged smart devices via local sinkhole rules.',
      'Documented full hardware/network architecture and failure-mode telemetry pipeline.',
    ],
    repoUrl: 'https://github.com/joshuasolomonp7-cloud/NetShield-IoT',
  },
  {
    id: 'local-ai-assistant',
    index: '03',
    title: 'Local AI Study & System Assistant',
    category: 'LOCAL LLM AUTOMATION // WINDOWS CLI',
    status: 'ACTIVE UTILITY',
    summary:
      'Windows automation utility powered by local quantized LLMs (Ollama) for directory organization and study-schedule alerts.',
    architectureOverview:
      'Built to run completely offline on local hardware using quantized Ollama models, eliminating cloud data leakage while automating repetitive academic file sorting and timetable-aware study notifications on Windows.',
    pipelineSteps: [
      {
        step: '01',
        label: 'Local Quantized Inference (Ollama)',
        detail:
          'Queries local LLM endpoints over localhost REST API with structured JSON output prompts for deterministic file-type and subject classification.',
      },
      {
        step: '02',
        label: 'Directory Watch & Automated Routing',
        detail:
          'Scans messy download and coursework folders in Python, mapping PDFs, lab reports, and code archives into clean semester hierarchies.',
      },
      {
        step: '03',
        label: 'Study-Schedule Alert Daemon',
        detail:
          'Parses local academic timetable blocks and dispatches deadline/revision prompts via native Windows task notifications.',
      },
    ],
    stack: ['Python', 'Ollama (Local LLM)', 'Windows Task Scheduler', 'PowerShell', 'JSON Schema'],
    outcomes: [
      'Zero external API dependency — 100% private local inference on personal workstation.',
      'Automated sorting of multi-format academic PDFs, decks, and source directories.',
      'Reliable scheduled study reminders synchronized with semester coursework.',
    ],
  },
  {
    id: 'multi-sensor-fire-smart-home',
    index: '04',
    title: 'Multi-Sensor Fire Alert & Smart Home Systems',
    category: 'EMBEDDED HARDWARE // COA MICRO-PROJECT',
    status: 'HARDWARE PROTOTYPE',
    summary:
      'ESP32 hardware prototypes integrating MQ-2 smoke, flame, DHT11, PIR, and LDR sensors.',
    architectureOverview:
      'Hardware-level microcontroller systems built for real-time hazard detection and environmental automation. Combines analog gas/smoke thresholding, infrared flame detection, thermal monitoring, occupancy sensing, and ambient light control on ESP32 GPIO/ADC buses.',
    pipelineSteps: [
      {
        step: '01',
        label: 'Multi-Channel Sensor Acquisition',
        detail:
          'Polls MQ-2 gas/smoke ADC values, IR flame digital interrupts, DHT11 temperature/humidity packets, PIR motion triggers, and LDR photoresistor levels.',
      },
      {
        step: '02',
        label: 'Sensor-Fusion Alert Logic',
        detail:
          'Correlates elevated smoke ppm + IR flame presence + thermal spikes to reduce false positives before latching buzzer and alert outputs.',
      },
      {
        step: '03',
        label: 'Automated Smart-Home Actuation',
        detail:
          'Drives relay-controlled lighting and status indicators dynamically from PIR occupancy and LDR ambient lux thresholds.',
      },
    ],
    stack: ['ESP32', 'Arduino IDE (C/C++)', 'MQ-2 Smoke', 'IR Flame Sensor', 'DHT11 / PIR / LDR'],
    outcomes: [
      'Delivered working breadboarded hardware demo with live multi-sensor serial telemetry.',
      'Demonstrated Computer Organization & Architecture (COA) interfacing across ADC, GPIO, and single-wire protocols.',
      'Authored complete engineering report and technical presentation.',
    ],
  },
];

export const ACADEMIC_TIMELINE: AcademicMilestone[] = [
  {
    index: '01',
    period: '2026 — PRESENT',
    degree: 'B.Tech in Computer Science & Cybersecurity',
    institution: 'Karunya Institute of Technology and Sciences',
    location: 'Coimbatore, Tamil Nadu',
    focus: 'Core systems programming in C, discrete mathematics, computer organization, and foundational networking.',
    statusTag: 'YEAR 1 // ACTIVE',
    logoAlt: 'Karunya Institute of Technology and Sciences emblem',
  },
  {
    index: '02',
    period: 'GRADE 12',
    degree: 'Higher Secondary Education',
    institution: 'Jain Vidyalaya',
    location: 'Madurai, Tamil Nadu',
    focus: 'Computer Science, Mathematics, and Physics foundations leading to undergraduate security engineering.',
    statusTag: 'COMPLETED',
    logoAlt: 'Jain Vidyalaya emblem',
  },
  {
    index: '03',
    period: 'GRADE 10',
    degree: 'Secondary School Education',
    institution: 'Vallaba Vidyalaya',
    location: 'Madurai, Tamil Nadu',
    focus: 'General sciences, analytical problem-solving, and early programming exploration.',
    statusTag: 'COMPLETED',
    logoAlt: 'Vallaba Vidyalaya emblem',
  },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  {
    index: '01',
    header: '01 / PROGRAMMING (C & PYTHON)',
    columnScope: 'PROFICIENT',
    items: [
      {
        name: 'C Programming',
        detail: 'Pointers, Dynamic Memory Allocation, Structures, File I/O',
        scope: 'PROFICIENT',
      },
      {
        name: 'Python Scripting & Automation',
        detail: 'CLI utilities, file pipelines, local API orchestration',
        scope: 'PROFICIENT',
      },
      {
        name: 'SQL Fundamentals',
        detail: 'Relational queries, schema design, parameterized statement safety',
        scope: 'PROFICIENT',
      },
      {
        name: 'TypeScript / React 19',
        detail: 'Typed UI systems, state machines, Vite SPA architecture',
        scope: 'ACTIVELY STUDYING',
      },
    ],
  },
  {
    index: '02',
    header: '02 / NETWORKING THEORY (ACTIVE STUDY)',
    columnScope: 'ACTIVELY STUDYING',
    items: [
      {
        name: 'OSI & TCP/IP Models',
        detail: 'Encapsulation, PDU boundaries, layer-by-layer diagnostics',
        scope: 'ACTIVELY STUDYING',
      },
      {
        name: 'IPv4 Subnetting & Supernetting',
        detail: 'CIDR masking, VLSM allocation, route summarization',
        scope: 'ACTIVELY STUDYING',
      },
      {
        name: 'Static/Dynamic NAT & DNS',
        detail: 'Address translation, port classifications, DNS resolution flow',
        scope: 'ACTIVELY STUDYING',
      },
      {
        name: 'Three-Way Handshake & Diagnostics',
        detail: 'SYN/SYN-ACK/ACK state transitions, PowerShell & Nmap inspection',
        scope: 'ACTIVELY STUDYING',
      },
    ],
  },
  {
    index: '03',
    header: '03 / SYSTEMS & EMBEDDED',
    columnScope: 'PROFICIENT',
    items: [
      {
        name: 'Kali Linux & Windows Dual-Boot',
        detail: 'Partitioned dual-OS workflows, CLI tooling, shell diagnostics',
        scope: 'PROFICIENT',
      },
      {
        name: 'ESP32 Microcontroller Prototyping',
        detail: 'GPIO/ADC interfacing, Wi-Fi promiscuous mode, sensor fusion',
        scope: 'PROFICIENT',
      },
      {
        name: 'Arduino IDE',
        detail: 'Embedded C/C++ firmware builds, serial telemetry debugging',
        scope: 'PROFICIENT',
      },
      {
        name: 'Git & GitHub',
        detail: 'Branching, commit hygiene, repository deployment workflows',
        scope: 'PROFICIENT',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'kaggle-python',
    title: 'Python Programming Certification',
    issuer: 'Kaggle',
    status: 'COMPLETED',
    focus:
      'Core Python syntax, functions, lists/dictionaries, loops, and working with external libraries.',
  },
  {
    id: 'cisco-iot',
    title: 'Introduction to Internet of Things (IoT)',
    issuer: 'Cisco Networking Academy',
    status: 'COMPLETED',
    focus:
      'Connected sensor architectures, network connectivity protocols, automation workflows, and IoT security fundamentals.',
  },
];


