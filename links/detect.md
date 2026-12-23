# Detection and hunting

Turn attacker behavior into rules, tests, and hunts.

## Detection engineering

Detection logic, coverage, false positives, the pyramid of pain.

**Start with this:** [Intro to Detection Engineering](https://tryhackme.com/room/introtodetectionengineering). How detections are designed and which frameworks help, with an exercise to finish.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The Pyramid of Pain](https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html) | David Bianco | Article | Free | ~9 min |
| [Intro to Detection Engineering](https://tryhackme.com/room/introtodetectionengineering) | TryHackMe | Lab | Free account | 1 h |
| [Alerting and detection strategy framework](https://github.com/palantir/alerting-detection-strategy-framework) | Palantir | Reference | Free | ~1 h |
| [The detection engineering process](https://www.youtube.com/watch?v=i2vOukyPp8c) | Black Hills Information Security | Video | Free | 1 h 20 min |
| [Introduction to detection engineering](https://academy.hackthebox.com/course/preview/introduction-to-detection-engineering) | Hack The Box Academy | Course | $30/month | ~10 h |

## Log pipelines and data lakes

Shippers, schemas, streaming, storage tiers.

**Start with this:** [Vector documentation](https://vector.dev/docs/). Its quickstart builds a small pipeline of sources, transforms and destinations that you can run.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/) | OpenTelemetry | Reference | Free | ~2 h |
| [Vector documentation](https://vector.dev/docs/) | Vector | Reference | Free | ~3 h |
| [Implement activity and event collection in Microsoft Sentinel](https://learn.microsoft.com/en-us/training/paths/implement-activity-event-collection-sentinel/) | Microsoft Learn | Course | Free | 3 h 40 min |
| [Open Cybersecurity Schema Framework](https://schema.ocsf.io/) | OCSF | Reference | Free | as needed |
| [Elastic: Using Logstash](https://tryhackme.com/room/logstash) | TryHackMe | Lab | $31/month | 1 h |

## Sigma and YARA

Rule syntax, conditions, field mapping.

**Start with this:** [Getting started with Sigma](https://sigmahq.io/docs/guide/getting-started.html). Installs the command line tool, then turns a first rule into a query for your SIEM.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Getting started with Sigma](https://sigmahq.io/docs/guide/getting-started.html) | SigmaHQ | Article | Free | ~8 min |
| [Hunting for hackers with Sigma rules](https://www.youtube.com/watch?v=WI3C3stHtcI) | John Hammond | Video | Free | 27 min |
| [Writing YARA rules](https://yara.readthedocs.io/en/stable/writingrules.html) | YARA | Article | Free | ~35 min |
| [Yara](https://tryhackme.com/room/yara) | TryHackMe | Lab | $17/month | 2 h |
| [YARA and Sigma for SOC analysts](https://academy.hackthebox.com/course/preview/yara--sigma-for-soc-analysts) | Hack The Box Academy | Course | $30/month | ~2 h |

## Detection as code

Version control, tests, staged rollout, rollback.

**Start with this:** [Detection as code and CI/CD for detection engineering](https://www.youtube.com/watch?v=Uw0r7lGN__Q). An interview with two labs: rules in version control, tested and shipped by a pipeline.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Detection as code and CI/CD for detection engineering](https://www.youtube.com/watch?v=Uw0r7lGN__Q) | CYBERWOX | Video | Free | 43 min |
| [Detections as Code reference](https://dac-reference.readthedocs.io/en/latest/) | Elastic | Reference | Free | ~4 h |
| [The main Sigma rule repository](https://github.com/SigmaHQ/sigma) | SigmaHQ | Reference | Free | as needed |

## Threat hunting

Hypotheses, baselines, rare events.

**Start with this:** [Threat Hunting: Introduction](https://tryhackme.com/room/threathuntingintroduction). Where hunts start, what to hunt for and which techniques to use, with a practical at the end.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Threat Hunting: Introduction](https://tryhackme.com/room/threathuntingintroduction) | TryHackMe | Lab | Free account | 1 h |
| [Cyber threat hunting level 1](https://www.youtube.com/watch?v=dRxJmpm_5zg) | Chris Brenton, Active Countermeasures | Video | Free | 4 h 50 min |
| [Threat Hunter Playbook](https://threathunterplaybook.com/) | Roberto and Jose Rodriguez | Lab | Free | ~10 h |
| [Introduction to threat hunting and hunting with Elastic](https://academy.hackthebox.com/course/preview/introduction-to-threat-hunting--hunting-with-elastic) | Hack The Box Academy | Course | $30/month | ~2 h |
| [FOR508: Advanced Incident Response, Threat Hunting, and Digital Forensics](https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training) | SANS | Course | $8,780 | 36 h |

## Testing detections

Atomic tests, emulation plans, validation.

**Start with this:** [How to test your security with Atomic Red Team](https://www.youtube.com/watch?v=KsgYbZK7Yyk). Sets up Atomic Red Team and runs a first test, so you can see whether your alerts fire.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How to test your security with Atomic Red Team](https://www.youtube.com/watch?v=KsgYbZK7Yyk) | John Hammond | Video | Free | 13 min |
| [MITRE Caldera documentation](https://caldera.readthedocs.io/en/latest/) | MITRE | Reference | Free | ~3 h |
| [Atomic Red Team](https://www.atomicredteam.io/) | Red Canary | Lab | Free | as needed |
| [Adversary Emulation Library](https://github.com/center-for-threat-informed-defense/adversary_emulation_library) | MITRE Engenuity | Reference | Free | as needed |
| [Atomic Red Team](https://tryhackme.com/room/atomicredteam) | TryHackMe | Lab | $31/month | 2 h |

## Deception

Honeypots, canary tokens, decoy accounts.

**Start with this:** [Introduction To Honeypots](https://tryhackme.com/room/introductiontohoneypots). You run Cowrie, an SSH honeypot, and read what bots and attackers do inside it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How to use canary tokens for threat hunting](https://www.youtube.com/watch?v=apixhc43JuE) | The CISO Perspective | Video | Free | 7 min |
| [Canarytokens, make a tripwire in a minute](https://canarytokens.org/) | Thinkst | Tool | Free | ~15 min |
| [Introduction To Honeypots](https://tryhackme.com/room/introductiontohoneypots) | TryHackMe | Lab | Free account | 1 h |
| [MITRE Engage, a framework for deception](https://engage.mitre.org/) | MITRE | Reference | Free | ~1 h |
| [T-Pot, many honeypots in one](https://github.com/telekom-security/tpotce) | Deutsche Telekom Security | Lab | Free | ~3 h |

## Behavior analytics

Baselines, peer groups, anomaly scores.

**Start with this:** [User and entity behavior analytics in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics). How one product builds baselines, finds anomalies and scores them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [User and entity behavior analytics in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics) | Microsoft | Article | Free | ~7 min |
| [Outside the closed world: machine learning for intrusion detection](https://www.icir.org/robin/papers/oakland10-ml.pdf) | IEEE S&P 2010 | Article | Free | ~45 min |
| [MS Sentinel: Detect](https://tryhackme.com/room/sentineldetect) | TryHackMe | Lab | $31/month | 1 h |

## Endpoint telemetry

Event tracing, kernel callbacks, eBPF, what agents collect.

**Start with this:** [Introduction to ETW](https://www.youtube.com/watch?v=-i_xAF7JqyA). Explains event tracing for Windows, which many endpoint tools read from.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [About event tracing](https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing) | Microsoft | Article | Free | ~5 min |
| [Introduction to ETW](https://www.youtube.com/watch?v=-i_xAF7JqyA) | Pavel Yosifovich | Video | Free | 23 min |
| [What each EDR product collects](https://github.com/tsale/EDR-Telemetry) | EDR Telemetry Project | Reference | Free | as needed |
