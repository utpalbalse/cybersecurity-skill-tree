# Industrial systems

Keep plants, power, and water running safely.

## How industrial systems work

PLCs, SCADA, operator screens, sensors, safety systems.

**Start with this:** [Introduction to the World of OT/ICS](https://tryhackme.com/room/introductiontotheworldofotics). What OT is, how it works, what operators see and how its security differs from IT.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Programmable logic controller](https://en.wikipedia.org/wiki/Programmable_logic_controller) | Wikipedia | Article | Free | ~25 min |
| [Introduction to the World of OT/ICS](https://tryhackme.com/room/introductiontotheworldofotics) | TryHackMe | Lab | Free account | 1 h |
| [Free industrial control systems training](https://www.cisa.gov/resources-tools/programs/ics-training-available-through-cisa) | CISA | Course | Free account | ~30 h |

## Industrial network design

The Purdue model, zones and conduits, one-way gateways.

**Start with this:** [SP 800-82: Guide to Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final). NIST's guide to industrial systems. Read the part on architecture first.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The Purdue model](https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture) | Wikipedia | Article | Free | ~3 min |
| [SP 800-82: Guide to Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final) | NIST | Reference | Free | ~8 h |

## Industrial protocols

Modbus, DNP3, OPC UA, EtherNet/IP, IEC 61850.

**Start with this:** [Modbus](https://en.wikipedia.org/wiki/Modbus). How Modbus works: registers, function codes and frames, and why it has no security of its own.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [OPC UA](https://en.wikipedia.org/wiki/OPC_Unified_Architecture) | Wikipedia | Article | Free | ~10 min |
| [Modbus](https://en.wikipedia.org/wiki/Modbus) | Wikipedia | Article | Free | ~20 min |
| [Zeek parsers for industrial protocols](https://github.com/cisagov/icsnpp) | CISA | Tool | Free | as needed |

## Asset discovery and monitoring

Passive discovery, Dragos, Claroty, Nozomi.

**Start with this:** [OT asset inventory guidance](https://www.cisa.gov/resources-tools/resources/foundations-ot-cybersecurity-asset-inventory-guidance-owners-and-operators). A process for listing industrial equipment and sorting it by what it does and how much it matters.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [OT asset inventory guidance](https://www.cisa.gov/resources-tools/resources/foundations-ot-cybersecurity-asset-inventory-guidance-owners-and-operators) | CISA | Article | Free | ~40 min |
| [Malcolm, free network traffic analysis for OT](https://github.com/cisagov/Malcolm) | CISA | Tool | Free | as needed |

## Industrial standards

IEC 62443, NIST SP 800-82, NERC CIP.

**Start with this:** [The ISA/IEC 62443 series](https://www.isa.org/standards/isa-62443-series-of-standards). Lists every part of the main industrial standard, so you know which one you need. The parts cost money.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The ISA/IEC 62443 series](https://www.isa.org/standards/isa-62443-series-of-standards) | ISA | Reference | Free | ~5 min |
| [NERC reliability standards](https://www.nerc.com/standards/reliability-standards) | NERC | Reference | Free | as needed |
| [ICS410: ICS/OT Cybersecurity for Practitioners](https://www.sans.org/cyber-security-courses/ics-ot-cybersecurity-for-practitioners) | SANS | Course | $9,230 | 36 h |

## Vendor and remote access

Jump hosts, approvals, recording, shared accounts.

**Start with this:** [Guide to securing remote access software](https://www.cisa.gov/resources-tools/resources/guide-securing-remote-access-software). How remote access tools get misused, how to spot it and how to allow them safely.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Guide to securing remote access software](https://www.cisa.gov/resources-tools/resources/guide-securing-remote-access-software) | CISA | Article | Free | ~30 min |

## Attacks on industry

Stuxnet, Industroyer, TRITON, ATT&CK for ICS.

**Start with this:** [Notable OT/ICS Cyberattacks](https://tryhackme.com/room/notableoticscyberattacks). Stuxnet, TRISIS, Colonial Pipeline, Ukraine and FrostyGoop, then a simulation.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Stuxnet](https://en.wikipedia.org/wiki/Stuxnet) | Wikipedia | Article | Free | ~55 min |
| [Notable OT/ICS Cyberattacks](https://tryhackme.com/room/notableoticscyberattacks) | TryHackMe | Lab | Free account | 1 h |
| [ATT&CK for ICS](https://attack.mitre.org/matrices/ics/) | MITRE | Reference | Free | as needed |

## Testing industrial systems

What breaks, lab replicas, vendor rules.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Industrial Control Systems](https://www.cisa.gov/topics/industrial-control-systems) | CISA | Reference | Free | ~30 min |
| [ATT&CK for ICS](https://attack.mitre.org/matrices/ics/) | MITRE | Reference | Free | as needed |
| [GRFICSv2 simulation](https://github.com/Fortiphyd/GRFICSv2) | Fortiphyd | Lab | Free | as needed |

## Industrial incident response

Safety first, manual operation, safe shutdown.

**Start with this:** [Cyber incident response roles and resources for water utilities](https://www.cisa.gov/resources-tools/resources/water-and-wastewater-sector-incident-response-guide-0). Who does what in an incident at a water utility.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Cyber incident response roles and resources for water utilities](https://www.cisa.gov/resources-tools/resources/water-and-wastewater-sector-incident-response-guide-0) | CISA | Article | Free | ~40 min |

## Safety and security together

Hazard studies, safety levels, shared failures.

**Start with this:** [Consequence-driven, cyber-informed engineering](https://inl.gov/national-security/cce/). Picks out what must never fail, then engineers the risk away instead of trusting the network.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Consequence-driven, cyber-informed engineering](https://inl.gov/national-security/cce/) | Idaho National Laboratory | Reference | Free | ~4 min |
| [Safety integrity level](https://en.wikipedia.org/wiki/Safety_integrity_level) | Wikipedia | Article | Free | ~6 min |
| [Hazard and operability study](https://en.wikipedia.org/wiki/Hazard_and_operability_study) | Wikipedia | Article | Free | ~10 min |
