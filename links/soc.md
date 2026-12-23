# Security operations

Watch for attacks and decide what is real.

## Logs and telemetry

Windows events, Sysmon, syslog, auditd, sign-in and cloud logs.

**Start with this:** [Intro to Logs](https://tryhackme.com/room/introtologs). The types of log, how they are collected and stored, and an exercise at the end.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Intro to Logs](https://tryhackme.com/room/introtologs) | TryHackMe | Lab | Free account | 30 min |
| [Best practices for event logging and threat detection](https://www.cisa.gov/resources-tools/resources/best-practices-event-logging-and-threat-detection) | CISA | Article | Free | ~40 min |
| [SP 800-92: Guide to Computer Security Log Management](https://csrc.nist.gov/pubs/sp/800/92/final) | NIST | Reference | Free | ~3 h |
| [A Sysmon configuration to learn from](https://github.com/SwiftOnSecurity/sysmon-config) | SwiftOnSecurity | Reference | Free | as needed |
| [Sysmon](https://tryhackme.com/room/sysmon) | TryHackMe | Lab | $17/month | 2 h |
| [Windows event logs and finding evil](https://academy.hackthebox.com/course/preview/windows-event-logs--finding-evil) | Hack The Box Academy | Course | $30/month | ~2 h |

## Packet analysis

Captures, filters, streams.

**Start with this:** [Learn Wireshark, a tutorial for beginners](https://www.youtube.com/watch?v=OU-A2EmVrKQ). Sets up Wireshark's columns, colors and filters, then works through a sample capture.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Learn Wireshark, a tutorial for beginners](https://www.youtube.com/watch?v=OU-A2EmVrKQ) | Chris Greer | Video | Free | 16 min |
| [Wireshark user's guide](https://www.wireshark.org/docs/wsug_html_chunked/) | Wireshark | Reference | Free | ~6 h |
| [Traffic analysis exercises](https://www.malware-traffic-analysis.net/training-exercises.html) | Malware-Traffic-Analysis.net | Lab | Free | ~20 h |
| [Wireshark: The Basics](https://tryhackme.com/room/wiresharkthebasics) | TryHackMe | Lab | $17/month | 1 h |
| [Intro to network traffic analysis](https://academy.hackthebox.com/course/preview/intro-to-network-traffic-analysis) | Hack The Box Academy | Course | $30/month | ~5 h |
| [Practical Packet Analysis, 3rd edition](https://nostarch.com/packetanalysis3) | No Starch Press | Book | From $40 | ~12 h |

## Phishing analysis

Headers, links, attachments, sender tricks.

**Start with this:** [Phishing Analysis Fundamentals](https://tryhackme.com/room/phishingemails1tryoe). Takes an email apart: address, delivery path, headers and body.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [SOC analyst lab: analyzing a phishing email](https://www.youtube.com/watch?v=k7HeshxhwPk) | MyDFIR | Video | Free | 26 min |
| [Phishing Analysis Fundamentals](https://tryhackme.com/room/phishingemails1tryoe) | TryHackMe | Lab | Free account | 30 min |
| [Phishing Emails in Action](https://tryhackme.com/room/phishingemails2rytmuv) | TryHackMe | Lab | Free account | 30 min |
| [Message header analyzer](https://mha.azurewebsites.net/) | Microsoft | Tool | Free | as needed |
| [Interactive sandbox for links and attachments](https://app.any.run/) | ANY.RUN | Tool | Free account | as needed |
| [Phishing email analysis](https://academy.hackthebox.com/course/preview/phishing-email-analysis-letsdefend) | Hack The Box Academy | Course | $30/month | ~2 h |

## Vulnerability management

Inventory, scanners, priorities, deadlines, exceptions.

**Start with this:** [Vulnerability Management Guide](https://owasp.github.io/www-project-vulnerability-management-guide/OWASP-Vuln-Mgm-Guide-Jul23-2020.pdf). Splits the work into three repeating cycles: detection, reporting and remediation.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Deciding what to fix first with SSVC](https://www.cisa.gov/stakeholder-specific-vulnerability-categorization-ssvc) | CISA | Article | Free | ~30 min |
| [OpenVAS](https://tryhackme.com/room/openvas) | TryHackMe | Lab | Free account | 45 min |
| [Vulnerability Management Guide](https://owasp.github.io/www-project-vulnerability-management-guide/OWASP-Vuln-Mgm-Guide-Jul23-2020.pdf) | OWASP | Article | Free | ~1 h |
| [Vulnerability Management](https://tryhackme.com/room/vulnerabilitymanagementkj) | TryHackMe | Lab | $17/month | 4 h |

## SIEM

Collection, parsing, normalizing, correlation, retention.

**Start with this:** [Introduction to SIEM](https://tryhackme.com/room/introtosiem). What feeds a SIEM, how its alerts are made, and a lab to investigate one.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Splunk tutorial for beginners](https://www.youtube.com/watch?v=3CiRs6WaWaU) | Jon Good | Video | Free | 12 min |
| [Introduction to SIEM](https://tryhackme.com/room/introtosiem) | TryHackMe | Lab | Free account | 2 h |
| [Wazuh quickstart, a free SIEM to run at home](https://documentation.wazuh.com/current/quickstart.html) | Wazuh | Lab | Free | ~2 h |
| [Configure SIEM security operations using Microsoft Sentinel](https://learn.microsoft.com/en-us/training/paths/configure-security-information-event-management-operations-using-microsoft-sentinel/) | Microsoft Learn | Course | Free | 4 h 30 min |
| [Free Splunk courses](https://www.splunk.com/en_us/training/free-courses/overview.html) | Splunk | Course | Free account | ~15 h |
| [Security monitoring and SIEM fundamentals](https://academy.hackthebox.com/course/preview/security-monitoring--siem-fundamentals) | Hack The Box Academy | Course | $30/month | ~2 h |

## Network detection

NetFlow, Zeek logs, beacons, traffic fingerprints.

**Start with this:** [C2 detection with RITA](https://tryhackme.com/room/detecting-c2-with-rita-aoc2025-m9n2b5v8c1). You find command-and-control traffic in a capture with RITA, a free tool.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Detecting malware beacons with Zeek and RITA](https://www.youtube.com/watch?v=eETUi-AZYgc) | Black Hills Information Security | Video | Free | 8 min |
| [C2 detection with RITA](https://tryhackme.com/room/detecting-c2-with-rita-aoc2025-m9n2b5v8c1) | TryHackMe | Lab | Free account | 1 h |
| [JA4+ network fingerprinting](https://github.com/FoxIO-LLC/ja4) | FoxIO | Reference | Free | ~1 h |
| [The Zeek manual](https://docs.zeek.org/en/master/) | Zeek | Reference | Free | ~6 h |
| [Security Onion documentation](https://docs.securityonion.net/en/2.4/) | Security Onion | Reference | Free | as needed |
| [Zeek](https://tryhackme.com/room/zeekbro) | TryHackMe | Lab | $17/month | 2 h |

## Attack surface management

Domains, exposed services, shadow IT, leaked credentials.

**Start with this:** [Complete Guide to Shodan](https://book.shodan.io/). What Shodan knows about every device on the internet, and how to search it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Attack surface analysis](https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html) | OWASP | Article | Free | ~9 min |
| [Complete Guide to Shodan](https://book.shodan.io/) | John Matherly | Book | Free | ~3 h |
| [Certificate search](https://crt.sh/) | Sectigo | Tool | Free | as needed |
| [Subfinder, httpx, Nuclei and other discovery tools](https://docs.projectdiscovery.io/) | ProjectDiscovery | Reference | Free | as needed |
| [Attack surface management](https://academy.hackthebox.com/course/preview/attack-surface-management) | Hack The Box Academy | Course | $30/month | ~2 h |

## Query languages

KQL, SPL, and SQL: filter, join, summarize.

**Start with this:** [Create queries for Microsoft Sentinel using KQL](https://learn.microsoft.com/en-us/training/paths/sc-200-utilize-kql-for-azure-sentinel/). Four modules on KQL, from a first statement to queries across several tables.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [KQL for beginners](https://www.youtube.com/watch?v=L1Av7vlrhkU) | Josh Madakor | Video | Free | 1 h 55 min |
| [Create queries for Microsoft Sentinel using KQL](https://learn.microsoft.com/en-us/training/paths/sc-200-utilize-kql-for-azure-sentinel/) | Microsoft Learn | Course | Free | 2 h 10 min |
| [Must Learn KQL](https://github.com/rod-trent/MustLearnKQL) | Rod Trent | Book | Free | ~8 h |
| [KC7, a detective game played in KQL](https://kc7cyber.com/) | KC7 Foundation | Lab | Free account | ~10 h |
| [Splunk: The Basics](https://tryhackme.com/room/splunk101) | TryHackMe | Lab | $17/month | 30 min |

## Alert triage

Severity, context, false positives, escalation.

**Start with this:** [SOC L1 Alert Triage](https://tryhackme.com/room/socl1alerttriage). What to read in an alert, which one to take first and how to decide if it is real.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [SOC L1 Alert Triage](https://tryhackme.com/room/socl1alerttriage) | TryHackMe | Lab | Free account | 1 h |
| [Defensive security labs](https://blueteamlabs.online/) | Blue Team Labs Online | Lab | Free account | ~20 h |
| [Blue team challenges](https://cyberdefenders.org/blueteam-ctf-challenges/) | CyberDefenders | Lab | Free account | ~40 h |
| [Alert Triage With Splunk](https://tryhackme.com/room/alerttriagewithsplunk) | TryHackMe | Lab | $17/month | 1 h |
| [SOC Level 1 path](https://tryhackme.com/path/outline/soclevel1) | TryHackMe | Course | $17/month | 65 h |

## Response automation

SOAR playbooks, enrichment, approvals, case management.

**Start with this:** [Automation rules and playbooks in Microsoft Sentinel](https://learn.microsoft.com/en-us/training/modules/implement-automation-rules-playbooks-sentinel/). Automation rules, ready-made playbooks and how to build your own, in half an hour.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Getting started with Shuffle, free open-source SOAR](https://shuffler.io/docs/getting_started) | Shuffle | Article | Free | ~5 min |
| [SOC automation project, part 1](https://www.youtube.com/watch?v=XR3eamn8ydQ) | MyDFIR | Video | Free | 12 min |
| [Automation rules and playbooks in Microsoft Sentinel](https://learn.microsoft.com/en-us/training/modules/implement-automation-rules-playbooks-sentinel/) | Microsoft Learn | Course | Free | 31 min |
| [Introduction to SOAR](https://tryhackme.com/room/soar) | TryHackMe | Lab | $17/month | 1 h |
| [SOAR fundamentals](https://academy.hackthebox.com/course/preview/soar-fundamentals) | Hack The Box Academy | Course | $30/month | ~1 h |

## AI in the SOC

Where models help with triage and where they mislead.

**Start with this:** [AI in Security](https://tryhackme.com/room/AIforcyber-aoc2025-y9wWQ1zRgB). A half-hour showcase of AI assistants in security work, and what to weigh before using one.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AI in Security](https://tryhackme.com/room/AIforcyber-aoc2025-y9wWQ1zRgB) | TryHackMe | Lab | Free account | 30 min |
| [SOC automation project 2.0: using AI in a SOC workflow](https://www.youtube.com/watch?v=Xh9AP-x06jU) | MyDFIR | Video | Free | 1 h 5 min |
| [Enhance security operations by using Microsoft Security Copilot](https://learn.microsoft.com/en-us/training/paths/security-copilot-and-ai/) | Microsoft Learn | Course | Free | 6 h |
