# Security architecture

Design systems that stay safe when parts of them fail.

## How large systems work

Load balancers, queues, caches, replicas, failure.

**Start with this:** [The System Design Primer](https://github.com/donnemartin/system-design-primer). A large free study guide to how big systems scale, with diagrams and exercises.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The Amazon Builders' Library](https://builder.aws.com/learn/topics/builders-library) | AWS | Article | Free | ~10 h |
| [The System Design Primer](https://github.com/donnemartin/system-design-primer) | Donne Martin | Book | Free | ~20 h |
| [The Architecture of Open Source Applications](https://aosabook.org/en/) | AOSA | Book | Free | ~20 h |
| [Designing Data-Intensive Applications, 2nd edition](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/) | O'Reilly | Book | $49/month | 22 h |

## Trust boundaries

Data flows, assumptions, what crosses each line.

**Start with this:** [Create a threat model using data-flow diagram elements](https://learn.microsoft.com/en-us/training/modules/tm-create-a-threat-model-using-foundational-data-flow-diagram-elements/). You draw a system's data flows and mark each place where trust changes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Trust boundary](https://en.wikipedia.org/wiki/Trust_boundary) | Wikipedia | Article | Free | ~2 min |
| [Confused deputy problem](https://en.wikipedia.org/wiki/Confused_deputy_problem) | Wikipedia | Article | Free | ~6 min |
| [Create a threat model using data-flow diagram elements](https://learn.microsoft.com/en-us/training/modules/tm-create-a-threat-model-using-foundational-data-flow-diagram-elements/) | Microsoft Learn | Course | Free | 42 min |

## Resilience by design

Blast radius, graceful failure, recovery.

**Start with this:** [Reliability in the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html). How to plan for limits, change and failure, and how to recover from each.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Principles of chaos engineering](https://principlesofchaos.org/) | Principles of Chaos | Article | Free | ~10 min |
| [Reliability in the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html) | AWS Well-Architected | Article | Free | ~4 h |
| [SP 800-160 volume 2: Developing Cyber-Resilient Systems](https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final) | NIST | Reference | Free | ~6 h |

## Security design review

Requirements, patterns, trade-offs.

**Start with this:** [Secure product design](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html). Principles, then five things to look at: context, components, connections, code and configuration.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Secure product design](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html) | OWASP | Article | Free | ~7 min |
| [Security pillar of the Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/security/) | Microsoft | Article | Free | ~3 h |
| [Building Secure and Reliable Systems](https://google.github.io/building-secure-and-reliable-systems/raw/toc.html) | Google | Book | Free | ~25 h |

## Zero trust architecture

Identity, device, network, app, and data decisions.

**Start with this:** [Zero trust architecture design principles](https://www.ncsc.gov.uk/collection/zero-trust/architecture-design-principles). Eight principles in plain language, starting with knowing what you have.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Zero Trust Maturity Model](https://www.cisa.gov/zero-trust-maturity-model) | CISA | Reference | Free | ~1 h |
| [Zero trust architecture design principles](https://www.ncsc.gov.uk/collection/zero-trust/architecture-design-principles) | UK NCSC | Article | Free | ~1 h |
| [Guiding principles and core components of Zero Trust](https://learn.microsoft.com/en-us/training/paths/zero-trust-principles/) | Microsoft Learn | Course | Free | 1 h 45 min |
| [SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) | NIST | Reference | Free | ~2 h |

## Reference architectures

Patterns, guardrails, paved roads.

**Start with this:** [Cybersecurity Reference Architectures](https://learn.microsoft.com/en-us/security/zero-trust/microsoft-reference-architecture). Diagrams that show how protections for identity, devices, networks and cloud fit together.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Cybersecurity Reference Architectures](https://learn.microsoft.com/en-us/security/zero-trust/microsoft-reference-architecture) | Microsoft | Article | Free | ~2 h |
| [Security patterns](https://securitypatterns.io/) | securitypatterns.io | Reference | Free | ~2 h |
| [AWS Security Reference Architecture](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/) | AWS | Reference | Free | ~3 h |

## Enterprise architecture

Capabilities, roadmaps, build or buy.

**Start with this:** [Enterprise architecture](https://en.wikipedia.org/wiki/Enterprise_architecture). What enterprise architects do and the words they use, before you open a framework.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Enterprise architecture](https://en.wikipedia.org/wiki/Enterprise_architecture) | Wikipedia | Article | Free | ~15 min |
| [The C4 model for drawing software architecture](https://c4model.com/) | Simon Brown | Article | Free | ~1 h |
| [The TOGAF Standard](https://www.opengroup.org/togaf) | The Open Group | Reference | Free | as needed |

## Legacy systems

Old platforms, compensating controls, technical debt.

**Start with this:** [Legacy application management](https://cheatsheetseries.owasp.org/cheatsheets/Legacy_Application_Management_Cheat_Sheet.html). What to do about systems you can't replace: inventory, access, vulnerabilities, change and monitoring.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The strangler fig approach to replacing old systems](https://martinfowler.com/bliki/StranglerFigApplication.html) | Martin Fowler | Article | Free | ~4 min |
| [Legacy application management](https://cheatsheetseries.owasp.org/cheatsheets/Legacy_Application_Management_Cheat_Sheet.html) | OWASP | Article | Free | ~9 min |
| [Obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products) | UK NCSC | Article | Free | ~9 min |
