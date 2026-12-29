import dfirPcapAnalysisWorkflow from '../../guide/dfir-pcap-analysis-workflow.md?raw';
import courtHardForensicsWriteup from '../../guide/court-hard-forensics-writeup.md?raw';

import nextraceCanYouSee from '../content/writeups/nextrace-can-u-see.md?raw';
import securityFootage from '../content/writeups/tryhackme-security-footage.md?raw';
import ipv6HopByHop from '../content/writeups/hbu-ipv6-hop-by-hop.md?raw';
import cursedBytes from '../content/writeups/cursed-bytes.md?raw';
import omegaVault from '../content/writeups/omega-vault.md?raw';
import amadeyApt from '../content/writeups/amadey-apt-c-36.md?raw';
import retailBreach from '../content/writeups/retailbreach.md?raw';
import playingWithPointers from '../content/writeups/dalctf-playing-with-pointers.md?raw';
import shamirCrypto from '../content/writeups/dalctf-shamir-crypto.md?raw';
import nmctfWorkstation from '../content/writeups/nmctf-compromised-workstation.md?raw';
import silentPulse from '../content/writeups/silent-pulse.md?raw';

const SOURCE_REPOSITORY =
  'https://github.com/chouaibdh10/My_CTF_Challenges__Writeups';

function cleanMarkdown(markdown) {
  return markdown
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/^#\s+.+(?:\r?\n)+/, '')
    .trim();
}

function readingStats(markdown) {
  const wordCount = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    wordCount,
    readTime: `${Math.max(1, Math.ceil(wordCount / 210))} min read`,
  };
}

function makePost(post) {
  const content = cleanMarkdown(post.content);
  return { ...post, ...readingStats(content), content };
}

const importedWriteups = [
  {
    id: 'silent-pulse',
    title: 'Silent Pulse',
    date: '2026-08-02',
    description:
      'Tracing an HTTP command-and-control beacon, decoding DNS-delivered tasking, and recovering an XOR-encrypted file from a PCAP.',
    tags: ['ITC CTF', 'Network Forensics', 'PCAP', 'HTTP C2', 'Wireshark', 'XOR'],
    category: 'Network Forensics',
    platform: 'myNEXzero',
    difficulty: 'Medium',
    featured: true,
    content: silentPulse,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/my-challenges/silent-pulse/solution/README.md`,
  },
  {
    id: 'nmctf-compromised-workstation',
    title: "Coco's Compromised Workstation",
    date: '2026-06-26',
    description:
      'A Linux forensic investigation tracing a fake invoice, privilege escalation, credential access, and abuse of an AI coding workflow.',
    tags: ['NMCTF', 'Linux', 'DFIR', 'Incident Response', 'MCP'],
    category: 'Forensics',
    platform: 'NMCTF',
    difficulty: 'Hard',
    featured: true,
    content: nmctfWorkstation,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/nmctf/FORENSIC_WRITEUP.md`,
  },
  {
    id: 'cyberdefenders-retailbreach',
    title: 'CyberDefenders — RetailBreach',
    date: '2026-06-26',
    description:
      'Investigating stored XSS, stolen admin sessions, path traversal, and data exfiltration in a retail web application PCAP.',
    tags: ['CyberDefenders', 'PCAP', 'Wireshark', 'Web Security', 'XSS'],
    category: 'Network Forensics',
    platform: 'CyberDefenders',
    difficulty: 'Intermediate',
    featured: true,
    content: retailBreach,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/cyberdefendears-labs/retailbreach/README.md`,
  },
  {
    id: 'cyberdefenders-amadey-apt-c-36',
    title: 'CyberDefenders — Amadey APT-C-36',
    date: '2026-06-26',
    description:
      'A memory-forensics investigation covering process ancestry, command lines, C2 infrastructure, payload staging, and persistence.',
    tags: ['CyberDefenders', 'Memory Forensics', 'Volatility', 'Malware', 'DFIR'],
    category: 'Memory Forensics',
    platform: 'CyberDefenders',
    difficulty: 'Intermediate',
    featured: true,
    content: amadeyApt,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/cyberdefendears-labs/amadey-apt-c-36/README.md`,
  },
  {
    id: 'omega-vault',
    title: 'OMEGA VAULT',
    date: '2026-06-26',
    description:
      'A three-stage cryptography challenge using a Bellcore RSA fault attack, noisy Shamir reconstruction, and stream decryption.',
    tags: ['Cryptography', 'RSA', 'Shamir', 'Python', 'Fault Attack'],
    category: 'Cryptography',
    platform: 'myNEXzero',
    difficulty: 'Hard',
    content: omegaVault,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/my-challenges/omega-vault/solution/README.md`,
  },
  {
    id: 'cursed-bytes',
    title: 'Cursed Bytes',
    date: '2026-06-26',
    description:
      'Reconstructing DNS exfiltration, deriving an XOR key, decompressing records, and decoding stenography chords.',
    tags: ['DNS', 'PCAP', 'XOR', 'zlib', 'Stenography'],
    category: 'Network Forensics',
    platform: 'myNEXzero',
    difficulty: 'Hard',
    content: cursedBytes,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/my-challenges/cursed-bytes/solutions/README.md`,
  },
  {
    id: 'dalctf-shamir-crypto',
    title: 'Shamir serait très en colère',
    date: '2026-06-26',
    description:
      'Breaking a malformed RSA key by discovering a tiny prime factor, rebuilding the private key, and decrypting the flag.',
    tags: ['DalCTF', 'Cryptography', 'RSA', 'Factorization', 'Python'],
    category: 'Cryptography',
    platform: 'DalCTF',
    difficulty: 'Intermediate',
    content: shamirCrypto,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/DalCTF/Shamir_crypto.md`,
  },
  {
    id: 'dalctf-playing-with-pointers',
    title: 'Playing with Pointers',
    date: '2026-06-26',
    description:
      'Recovering a missing C statement through type punning, Quake’s fast inverse square root, and pointer analysis.',
    tags: ['DalCTF', 'Reverse Engineering', 'C', 'Pointers'],
    category: 'Reverse Engineering',
    platform: 'DalCTF',
    difficulty: '500 pts',
    content: playingWithPointers,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/DalCTF/Playing%20with%20Pointers.md`,
  },
  {
    id: 'hbu-ipv6-hop-by-hop',
    title: 'HBU BSides — IPv6 Hop-by-Hop',
    date: '2025-12-21',
    description:
      'Extracting covert data from ICMPv6 Hop-by-Hop PadN options with sequence reassembly, XOR, and Base64.',
    tags: ['HBU BSides', 'IPv6', 'Wireshark', 'XOR', 'Covert Channel'],
    category: 'Network Forensics',
    platform: 'HBU BSides',
    difficulty: 'Intermediate',
    content: ipv6HopByHop,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/hbu-ipv6-hop-by-hop/README.md`,
  },
  {
    id: 'tryhackme-security-footage',
    title: 'TryHackMe — Security Footage Recovery',
    date: '2025-11-06',
    description:
      'Recovering destroyed CCTV footage by locating JPEG traffic and carving images from a packet capture.',
    tags: ['TryHackMe', 'Forensics', 'Wireshark', 'Foremost', 'File Carving'],
    category: 'Forensics',
    platform: 'TryHackMe',
    difficulty: 'Easy',
    content: securityFootage,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/tryhackme/tryhackme-security-footage/README.md`,
  },
  {
    id: 'nextrace-can-u-see',
    title: 'Nextrace — can_u_see.jpg',
    date: '2025-10-24',
    description:
      'Finding a hidden passphrase in EXIF metadata and extracting a concealed flag with steghide.',
    tags: ['Nextrace', 'Steganography', 'EXIF', 'steghide', 'Base64'],
    category: 'Forensics',
    platform: 'Nextrace',
    difficulty: 'Easy',
    content: nextraceCanYouSee,
    sourceUrl: `${SOURCE_REPOSITORY}/blob/main/my-challenges/nextrace-can-u-see/README.md`,
  },
].map((post) => makePost({ ...post, type: 'ctf' }));

const originalPosts = [
  {
    id: 'csaw-mena-2026-first-place-cascroot',
    title: '1st Place (Remote) ? CSAW MENA CTF 2026',
    date: '2026-12-01',
    description:
      'Our team CascRoot secured first place in the remote category of CSAW MENA CTF 2026, hosted by NYU Abu Dhabi.',
    tags: ['CSAW MENA', 'CTF', 'CascRoot', 'Achievement'],
    category: 'Achievement',
    type: 'blog',
    featured: true,
    content: `## First place with CascRoot

I?m proud to share that my team [CascRoot](https://www.linkedin.com/company/casc-root/) and I secured **1st place in the remote category of CSAW MENA CTF 2026**, hosted by NYU Abu Dhabi.

We had planned to travel to Abu Dhabi and compete in person, but visa issues kept us from making the trip. We competed remotely instead and gave it our best. Taking first place together made the result especially meaningful.

A huge thank you to my teammates [Rayane Boucheraine](https://www.linkedin.com/in/rayane-boucheraine/), [Mohamed Anis KOUA](https://www.linkedin.com/in/kouamohamedanis/), and [AYOUB TOUATI](https://www.linkedin.com/in/ayoub-touati-916578267/) for their dedication and teamwork.

Special thanks to **CSAW MENA, NYU Abu Dhabi, and the Center for Cyber Security** for organizing the competition and giving us this opportunity.`,
  },
  {
    id: 'bdl-banque-cybersecurity-internship-2026',
    title: 'Cybersecurity Internship at BDL Banque',
    date: '2026-08-13',
    description:
      'Designing and lab validating a phishing incident response playbook with Wazuh, pfSense, and Suricata during my internship at BDL Banque.',
    tags: ['Internship', 'BDL Banque', 'SOC', 'Wazuh', 'Incident Response', 'Phishing'],
    category: 'Experience',
    type: 'blog',
    content: `## Internship overview

From **July 14 to August 13, 2026**, I completed a cybersecurity internship at **BDL Banque** with the Information Systems Directorate, in the information systems security service.

My assignment was to design a practical **phishing incident response playbook** and validate its workflow in a SOC lab. The work focused on helping analysts respond consistently, preserve useful evidence, and determine what happened after a suspicious email was reported.

## SOC lab and workflow

The lab brought together **Wazuh** for SIEM/XDR monitoring, **pfSense** for firewall logs, **Suricata** for IDS/IPS alerts, and a Windows endpoint with Wazuh agent telemetry. I used the sources to build an investigation timeline around the reported email and any user interaction.

The playbook covers email triage, checking whether a user clicked a link or opened an attachment, endpoint and network investigation, severity assignment, containment, eradication, recovery, and incident closure. It includes practical Wazuh queries and Windows and Microsoft Defender event references, with decisions guided by the evidence available.

## Validation and takeaways

I exercised the workflow against simulated scenarios involving a suspicious link, credential entry, and an opened attachment. This helped connect endpoint events with firewall and IDS context and clarify which response actions fit each case.

The internship strengthened my skills in threat hunting, Windows event analysis, phishing investigation, incident documentation, and SOC response planning. It also reinforced the importance of adapting searches to the telemetry actually collected and preserving evidence before remediation.

Thanks to my BDL supervisor **M. Dadou Mohamed**, my ESTIN academic supervisor **Dr. Amara Karima**, and the BDL IT and security team for their guidance and support.`,
  },
  {
    id: 'kiln-shadow-gica-hackathon-concept',
    title: 'KILN-SHADOW — GICA Kiln Intelligence Concept',
    date: '2026-12-29',
    description:
      'A hackathon concept for an advisory kiln intelligence dashboard, designed around simulated GICA production-line data and process monitoring.',
    tags: ['Hackathon', 'GICA', 'Industrial UI', 'Dashboard'],
    category: 'Project Notes',
    type: 'blog',
    content: `## The concept

KILN-SHADOW is a dashboard concept for viewing cement-kiln production stages, sensor readings, and operational notifications in one interface. The prototype uses simulated values and is advisory only.

It explores how a focused operations view could make process zones and key signals easier to scan. It does not connect to plant systems or provide operational control.

[Open the interactive KILN-SHADOW concept](/kiln-shadow.html)`,
  },
  {
    id: 'dfir-pcap-analysis-workflow',
    title: 'A Practical DFIR PCAP Analysis Workflow',
    date: '2026-04-20',
    description:
      'A repeatable seven-step workflow for moving from raw packets to a defensible incident narrative with Wireshark and tshark.',
    tags: ['DFIR', 'Forensics', 'Network', 'PCAP', 'Wireshark', 'tshark'],
    category: 'Security Notes',
    type: 'blog',
    featured: true,
    content: dfirPcapAnalysisWorkflow,
  },
  {
    id: 'court-hard-forensics-writeup',
    title: 'Court (Hard) — MQTT, XOR & Stenography',
    date: '2025-12-28',
    description:
      'Recovering a flag exfiltrated over MQTT by decoding XOR/hex payloads and rebuilding court-reporter strokes.',
    tags: ['CTF', 'MQTT', 'PCAP', 'XOR', 'Stenography'],
    category: 'Network Forensics',
    type: 'ctf',
    platform: 'Cybears',
    difficulty: 'Hard',
    content: courtHardForensicsWriteup,
  },
].map(makePost);

export const ctfWriteups = [...importedWriteups, ...originalPosts.filter((p) => p.type === 'ctf')];
export const blogPosts = originalPosts.filter((p) => p.type === 'blog');
export const posts = [...ctfWriteups, ...blogPosts].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
);

export function getCategories(collection = posts) {
  const counts = collection.reduce((map, post) => {
    map[post.category] = (map[post.category] || 0) + 1;
    return map;
  }, {});

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getTags(collection = posts) {
  return [...new Set(collection.flatMap((post) => post.tags))].sort();
}

export default posts;
