# Secure development

Help developers ship software that holds up.

## Secure coding

Input validation, output encoding, error handling, safe libraries.

**Start with this:** [Developing Secure Software](https://training.linuxfoundation.org/training/developing-secure-software-lfd121/). How to write software that is hard to attack, and how to limit the damage when something gets through.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) | OWASP | Article | Free | ~6 min |
| [Security lessons for developers](https://learn.snyk.io/) | Snyk Learn | Course | Free | ~15 h |
| [Developing Secure Software](https://training.linuxfoundation.org/training/developing-secure-software-lfd121/) | OpenSSF and Linux Foundation | Course | Free account | ~16 h |
| [SEI CERT coding standards](https://cmu-sei.github.io/secure-coding-standards/) | Carnegie Mellon SEI | Reference | Free | as needed |
| [Designing Secure Software](https://nostarch.com/designing-secure-software) | No Starch Press | Book | From $40 | ~12 h |

## Threat modeling

STRIDE, PASTA, data flow diagrams, abuse cases.

**Start with this:** [Threat Modeling Security Fundamentals](https://learn.microsoft.com/en-us/training/paths/tm-threat-modeling-fundamentals/). Seven modules that take you from a diagram to a list of threats and fixes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Threat modeling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | OWASP | Article | Free | ~10 min |
| [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) | Threat Modeling Manifesto | Article | Free | ~10 min |
| [Threat Modeling Security Fundamentals](https://learn.microsoft.com/en-us/training/paths/tm-threat-modeling-fundamentals/) | Microsoft Learn | Course | Free | 3 h 10 min |
| [Threat Dragon, a free diagram tool](https://www.threatdragon.com/) | OWASP | Tool | Free | as needed |
| [Threat Modeling: Designing for Security](https://www.wiley.com/en-us/shop/general-introductory-computer-science/threat-modeling-designing-for-security-p-9781118809990) | Wiley | Book | From $54 | ~20 h |

## Secure code review

Data flow, risky functions, authorization checks.

**Start with this:** [Security code review 101](https://www.youtube.com/watch?v=rAwxFw25x3E). An hour on what to look for when you read code for security flaws.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How to do a code review](https://google.github.io/eng-practices/review/) | Google | Article | Free | ~1 h |
| [Security code review 101](https://www.youtube.com/watch?v=rAwxFw25x3E) | OWASP DevSlop | Video | Free | 1 h |
| [OWASP Code Review Guide](https://owasp.org/projects/code-review-guide) | OWASP | Book | Free | ~8 h |

## Code scanning

Static, dynamic, dependency, and secret scanning.

**Start with this:** [Learn to write Semgrep rules](https://semgrep.dev/learn). You write scanner rules in the browser. The first lesson takes about ten minutes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Getting started with ZAP](https://www.zaproxy.org/getting-started/) | ZAP | Article | Free | ~15 min |
| [Introduction to CodeQL](https://www.youtube.com/watch?v=rQRlnUQPXDw) | Trail of Bits | Video | Free | 1 h |
| [Learn to write Semgrep rules](https://semgrep.dev/learn) | Semgrep | Lab | Free | ~2 h |
| [SAST](https://tryhackme.com/room/sast) | TryHackMe | Lab | $17/month | 30 min |

## Secrets management

Vaults, rotation, delivery at run time.

**Start with this:** [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html). Follows a secret from creation to removal, with access, automation and pipelines on the way.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | OWASP | Article | Free | ~20 min |
| [HashiCorp Vault for beginners](https://www.youtube.com/watch?v=klyAhaklGNU) | TechWorld with Nana | Video | Free | 29 min |
| [Manage application secrets with Azure Key Vault](https://learn.microsoft.com/en-us/training/modules/manage-app-secrets-key-vault/) | Microsoft Learn | Course | Free | 1 h 15 min |
| [WrongSecrets, a game about how not to store secrets](https://github.com/OWASP/wrongsecrets) | OWASP | Lab | Free | ~5 h |

## Memory safety

Ownership, bounds checks, unsafe code, migration.

**Start with this:** [Transitioning to memory safety: lessons from Android](https://www.youtube.com/watch?v=2Pm8l5O26ds). How Android brought Rust into a large existing codebase, and what the team learned.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The case for memory safe roadmaps](https://www.cisa.gov/resources-tools/resources/case-memory-safe-roadmaps) | CISA | Article | Free | ~30 min |
| [Transitioning to memory safety: lessons from Android](https://www.youtube.com/watch?v=2Pm8l5O26ds) | RustNL | Video | Free | 34 min |
| [Comprehensive Rust](https://google.github.io/comprehensive-rust/) | Google | Course | Free | ~32 h |

## Secure development lifecycle

NIST SSDF, OWASP SAMM, gates, metrics.

**Start with this:** [SP 800-218: Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final). Practices that you can add to any way of building software, from preparing to responding.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [SP 800-218: Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) | NIST | Reference | Free | ~2 h |
| [Software Assurance Maturity Model](https://owaspsamm.org/model/) | OWASP SAMM | Reference | Free | ~2 h |
| [Application Security Verification Standard](https://asvs.owasp.org/) | OWASP | Reference | Free | as needed |
| [SSDLC](https://tryhackme.com/room/securesdlc) | TryHackMe | Lab | $17/month | 2 h |

## Secure defaults

Safe frameworks, guardrails, developer experience.

**Start with this:** [Scaling application security with paved roads](https://netflixtechblog.medium.com/scaling-appsec-at-netflix-6a13d7ab6043). How Netflix made the secure way the easy way, in four minutes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Scaling application security with paved roads](https://netflixtechblog.medium.com/scaling-appsec-at-netflix-6a13d7ab6043) | Netflix | Article | Free | ~4 min |
| [Secure by design](https://www.cisa.gov/securebydesign) | CISA | Reference | Free | ~1 h |

## Running a bug bounty

Scope, triage, payouts, researcher relations.

**Start with this:** [Vulnerability disclosure for organisations](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html). How to take in reports, decide on rewards and talk to the people who send them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Vulnerability disclosure policy template](https://www.cisa.gov/vulnerability-disclosure-policy-template) | CISA | Reference | Free | ~8 min |
| [Vulnerability disclosure for organisations](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html) | OWASP | Article | Free | ~15 min |

## Product security response

Intake, severity, fixes, advisories, CVE assignment, VEX.

**Start with this:** [PSIRT Services Framework](https://www.first.org/standards/frameworks/psirts/psirt_services_framework_v1.1). Everything a product security team does, from taking in reports to publishing advisories.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Minimum requirements for VEX](https://www.cisa.gov/resources-tools/resources/minimum-requirements-vulnerability-exploitability-exchange-vex) | CISA | Article | Free | ~30 min |
| [CVE assignment rules](https://www.cve.org/ResourcesSupport/AllResources/CNARules) | CVE Program | Reference | Free | ~1 h |
| [PSIRT Services Framework](https://www.first.org/standards/frameworks/psirts/psirt_services_framework_v1.1) | FIRST | Reference | Free | ~2 h |

## Reviewing AI-written code

Common mistakes in generated code, invented packages.

**Start with this:** [Security-focused instructions for AI code assistants](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions.html). Instructions to give a coding assistant, with the security reasons behind them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Security-focused instructions for AI code assistants](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions.html) | OpenSSF | Article | Free | ~30 min |
| [Do users write more insecure code with AI assistants?](https://arxiv.org/abs/2211.03622) | Stanford | Article | Free | ~40 min |
| [Package hallucinations by code-generating LLMs](https://arxiv.org/abs/2406.10279) | USENIX Security 2025 | Article | Free | ~40 min |
