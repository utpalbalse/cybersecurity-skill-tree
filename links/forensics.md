# Digital forensics

Prove what happened from what was left behind.

## Evidence handling

Order of volatility, imaging, hashing, chain of custody.

**Start with this:** [Intro to Digital Forensics](https://tryhackme.com/room/introdigitalforensics). The forensic process step by step, then a practical example.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [RFC 3227: Guidelines for evidence collection and archiving](https://datatracker.ietf.org/doc/html/rfc3227) | IETF | Article | Free | ~20 min |
| [Intro to Digital Forensics](https://tryhackme.com/room/introdigitalforensics) | TryHackMe | Lab | Free account | 1 h 30 min |
| [SP 800-86: Guide to Integrating Forensic Techniques into Incident Response](https://csrc.nist.gov/pubs/sp/800/86/final) | NIST | Reference | Free | ~4 h |
| [Introduction to digital forensics](https://academy.hackthebox.com/course/preview/introduction-to-digital-forensics) | Hack The Box Academy | Course | $30/month | ~3 h |

## Disks and file systems

Partitions, NTFS, ext4, APFS, RAID, deleted data, timestamps.

**Start with this:** [Anatomy of an NTFS file record](https://www.youtube.com/watch?v=l4IphrAjzeY). Takes one NTFS file record apart by hand, so you see where a file's details are kept.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Anatomy of an NTFS file record](https://www.youtube.com/watch?v=l4IphrAjzeY) | 13Cubed | Video | Free | 12 min |
| [Disk Analysis & Autopsy](https://tryhackme.com/room/autopsy2ze0) | TryHackMe | Lab | Free account | 45 min |
| [Autopsy, a free disk forensics tool](https://www.sleuthkit.org/autopsy/) | Sleuth Kit Labs | Tool | Free | as needed |
| [Practice disk images](https://digitalcorpora.org/) | Digital Corpora | Lab | Free | as needed |
| [Basics of hard disks and file systems](https://academy.hackthebox.com/course/preview/basics-of-hard-disks-and-file-systems) | Hack The Box Academy | Course | $30/month | ~2 h |

## Memory forensics

Capture, processes, injected code, handles.

**Start with this:** [Volatility Essentials](https://tryhackme.com/room/volatilityessentials). You take a memory image and pull its processes and network connections out with Volatility.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Introduction to memory forensics](https://www.youtube.com/watch?v=1PAGcPJFwbE) | 13Cubed | Video | Free | 23 min |
| [Volatility Essentials](https://tryhackme.com/room/volatilityessentials) | TryHackMe | Lab | Free account | 1 h |
| [Volatility 3 documentation](https://volatility3.readthedocs.io/en/latest/) | Volatility Foundation | Reference | Free | ~3 h |
| [Memory forensics](https://academy.hackthebox.com/course/preview/memory-forensics) | Hack The Box Academy | Course | $30/month | ~2 h |
| [The Art of Memory Forensics](https://www.wiley.com/en-us/shop/general-introductory-computer-science/the-art-of-memory-forensics-detecting-malware-and-threats-in-windows-linux-and-mac-memory-p-9781118825099) | Wiley | Book | From $58 | ~50 h |

## Mobile forensics

Acquisition types, app databases, encryption, backups.

**Start with this:** [Mobile Acquisition](https://tryhackme.com/room/mobileacquisition). The types of acquisition, and what gets in the way on today's phones.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Introduction to iLEAPP](https://www.youtube.com/watch?v=fEYV5vVAdu4) | 13Cubed | Video | Free | 15 min |
| [Mobile Acquisition](https://tryhackme.com/room/mobileacquisition) | TryHackMe | Lab | Free account | 45 min |
| [SP 800-101: Guidelines on Mobile Device Forensics](https://csrc.nist.gov/pubs/sp/800/101/r1/final) | NIST | Reference | Free | ~4 h |
| [ALEAPP, a parser for Android artifacts](https://github.com/abrignoni/ALEAPP) | Alexis Brignoni | Tool | Free | as needed |

## Network forensics

Captures, flow records, proxies, DNS history.

**Start with this:** [Malware Traffic Analysis](https://www.malware-traffic-analysis.net/). Captures of real infections to work through, with tutorials beside them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Public packet captures to practice on](https://www.netresec.com/?page=PcapFiles) | Netresec | Lab | Free | as needed |
| [Malware Traffic Analysis](https://www.malware-traffic-analysis.net/) | Brad Duncan | Lab | Free | as needed |
| [NetworkMiner](https://tryhackme.com/room/networkminer) | TryHackMe | Lab | $17/month | 1 h |
| [Network forensics](https://academy.hackthebox.com/course/preview/network-forensics) | Hack The Box Academy | Course | $30/month | ~3 h |

## Cloud and SaaS forensics

Audit logs, snapshots, retention limits.

**Start with this:** [Microsoft expanded cloud logs playbook](https://www.cisa.gov/resources-tools/resources/microsoft-expanded-cloud-logs-implementation-playbook). Which Microsoft audit logs matter in an investigation, and how to search them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Microsoft expanded cloud logs playbook](https://www.cisa.gov/resources-tools/resources/microsoft-expanded-cloud-logs-implementation-playbook) | CISA | Article | Free | ~1 h |
| [Audit and search activity in Microsoft Purview](https://learn.microsoft.com/en-us/training/paths/purview-audit-search/) | Microsoft Learn | Course | Free | 1 h 30 min |
| [Microsoft-Extractor-Suite, for collecting cloud evidence](https://github.com/invictus-ir/Microsoft-Extractor-Suite) | Invictus IR | Tool | Free | as needed |
| [AWS forensics](https://academy.hackthebox.com/course/preview/aws-forensics) | Hack The Box Academy | Course | $30/month | ~2 h |

## Reports and testimony

Findings, opinions, certainty, discovery.

**Start with this:** [Daubert standard](https://en.wikipedia.org/wiki/Daubert_standard). The test that US courts use to decide whether expert evidence is allowed.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Daubert standard](https://en.wikipedia.org/wiki/Daubert_standard) | Wikipedia | Article | Free | ~15 min |
| [Rule 702: Testimony by expert witnesses](https://www.law.cornell.edu/rules/fre/rule_702) | Cornell Law School | Article | Free | ~20 min |
| [Writing reports on security incidents](https://academy.hackthebox.com/course/preview/writing-reports-on-security-incidents) | Hack The Box Academy | Course | $30/month | ~2 h |

## Windows forensics

Registry, prefetch, event logs, shellbags, browser history.

**Start with this:** [Introduction to Windows forensics](https://www.youtube.com/watch?v=VYROU-ZwZX8). About an hour on the main places where Windows records what happened.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Windows Forensics 1](https://tryhackme.com/room/windowsforensics1) | TryHackMe | Lab | Free account | 1 h |
| [Introduction to Windows forensics](https://www.youtube.com/watch?v=VYROU-ZwZX8) | 13Cubed | Video | Free | 1 h 5 min |
| [Eric Zimmerman's tools](https://ericzimmerman.github.io/) | Eric Zimmerman | Tool | Free | as needed |
| [Windows forensic analysis poster](https://www.sans.org/posters/windows-forensic-analysis) | SANS | Reference | Free | as needed |
| [Investigating Windows Endpoints](https://training.13cubed.com/investigating-windows-endpoints) | 13Cubed | Course | $795 | ~25 h |
| [FOR500: Windows Forensic Analysis](https://www.sans.org/cyber-security-courses/windows-forensic-analysis) | SANS | Course | $8,780 | 36 h |

## Mac and Linux forensics

Unified logs, launch agents, cron, shell history.

**Start with this:** [Linux forensics for non-Linux users](https://www.youtube.com/watch?v=4d326HlQ3V0). Linux forensics for people who know Windows, by someone who teaches it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Linux forensics for non-Linux users](https://www.youtube.com/watch?v=4d326HlQ3V0) | Hal Pomeranz | Video | Free | 47 min |
| [macOS Forensics: The Basics](https://tryhackme.com/room/macosforensicsbasics) | TryHackMe | Lab | Free account | 1 h 30 min |
| [UAC, evidence collection for Unix-like systems](https://github.com/tclahr/uac) | Thiago Canozzo Lahr | Tool | Free | as needed |
| [Linux Forensics](https://tryhackme.com/room/linuxforensics) | TryHackMe | Lab | $17/month | 2 h |

## Forensics at scale

Remote collection, triage packages, stacking.

**Start with this:** [Velociraptor step by step](https://www.youtube.com/watch?v=p9pQ2g-18o4). Installs Velociraptor and collects evidence with it, start to finish.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Velociraptor step by step](https://www.youtube.com/watch?v=p9pQ2g-18o4) | MyDFIR | Video | Free | 27 min |
| [KAPE](https://tryhackme.com/room/kape) | TryHackMe | Lab | Free account | 1 h 30 min |
| [Velociraptor training](https://docs.velociraptor.app/training/) | Velociraptor | Course | Free | ~10 h |
| [Timesketch, for building timelines together](https://timesketch.org/) | Google | Tool | Free | as needed |
