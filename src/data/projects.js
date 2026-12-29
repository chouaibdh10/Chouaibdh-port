const projects = [
  {
    id: 'sentinellite',
    title: 'SentinelLite',
    eyebrow: 'Mini SIEM ? Team 404',
    description:
      'A lightweight SIEM that collects and normalizes host logs, detects suspicious activity, correlates alerts into incidents, and presents triage in a local SOC dashboard.',
    impact: '12 configurable detection rules with MITRE ATT&CK mapping',
    stack: ['Python', 'Flask', 'FastAPI', 'SQLite', 'Docker'],
    githubUrl: 'https://github.com/Conduite-Projets-2026/404',
    accent: 'slate',
    artLabel: 'SIEM',
    featured: true,
  },
  {
    id: 'dz-fellah',
    title: 'DZ-Fellah',
    eyebrow: 'Agritech platform',
    description:
      'A direct marketplace connecting Algerian farmers with local consumers through a fast, approachable product experience.',
    impact: 'Designed for a local-first agricultural ecosystem',
    stack: ['React', 'Vite', 'Responsive UI'],
    liveUrl: 'https://dz-fellah.vercel.app/',
    githubUrl: 'https://github.com/chouaibdh10',
    accent: 'blue',
    artLabel: 'DZ',
    featured: true,
  },
  {
    id: 'ctf-writeups',
    title: 'CTF Challenge Library',
    eyebrow: 'Security knowledge base',
    description:
      'A curated, reproducible collection of CTF solutions spanning DFIR, network forensics, reverse engineering, steganography, and cryptography.',
    impact: '11 imported writeups across 6 challenge families',
    stack: ['DFIR', 'Python', 'Wireshark', 'Cryptography'],
    githubUrl: 'https://github.com/chouaibdh10/My_CTF_Challenges__Writeups',
    internalUrl: '/ctf',
    accent: 'slate',
    artLabel: 'CTF',
    featured: true,
  },
  {
    id: 'web-quality-algerian-ministries',
    title: 'Web Quality — Algerian Ministries',
    eyebrow: 'Web quality analysis',
    description:
      'A web application for evaluating and presenting the quality of Algerian ministry websites through a clear, accessible interface.',
    impact: 'Published as a live web experience',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://web-quality-algerian-ministries.vercel.app/',
    githubUrl: 'https://github.com/chouaibdh10/WEB_QUALITY_ALGERIAN_MINISTRIES',
    accent: 'blue',
    artLabel: 'WQ',
    featured: true,
  },
  {
    id: 'connect-four-ai',
    title: 'Connect Four AI',
    eyebrow: 'Artificial intelligence',
    description:
      'A Connect Four game available in terminal and web versions, with an AI opponent powered by Minimax and alpha-beta pruning.',
    impact: 'Three difficulty levels with optimized move selection',
    stack: ['Python', 'JavaScript', 'Minimax', 'Alpha-Beta Pruning'],
    githubUrl: 'https://github.com/chouaibdh10/projet-ai',
    accent: 'slate',
    artLabel: 'AI',
    featured: true,
  },
];

export default projects;
