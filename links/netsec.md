# Network security

Control what can talk to what.

## Firewalls and segmentation

Stateful and next-generation firewalls, zones, DMZs, egress rules.

**Start with this:** [What is a firewall?](https://www.cloudflare.com/learning/security/what-is-a-firewall/). The types of firewall, and when to use hardware or software, in eight minutes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is a firewall?](https://www.cloudflare.com/learning/security/what-is-a-firewall/) | Cloudflare | Article | Free | ~8 min |
| [SP 800-41: Guidelines on Firewalls and Firewall Policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final) | NIST | Reference | Free | ~2 h |
| [pfSense documentation, a free firewall to practice on](https://docs.netgate.com/pfsense/en/latest/) | Netgate | Reference | Free | as needed |
| [Firewall Fundamentals](https://tryhackme.com/room/firewallfundamentals) | TryHackMe | Lab | $17/month | 1 h |
| [Secure network design](https://academy.hackthebox.com/course/preview/secure-network-design) | Hack The Box Academy | Course | $30/month | ~3 h |

## VPNs and remote access

IPsec, WireGuard, TLS VPNs, jump servers.

**Start with this:** [What is IPsec?](https://www.cloudflare.com/learning/network-layer/what-is-ipsec/). How IPsec builds a tunnel, the protocols it uses, and when to pick tunnel or transport mode.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is WireGuard?](https://www.youtube.com/watch?v=mxpHRdO4rDU) | All Things Secured | Video | Free | 4 min |
| [What is IPsec?](https://www.cloudflare.com/learning/network-layer/what-is-ipsec/) | Cloudflare | Article | Free | ~7 min |
| [WireGuard overview and quick start](https://www.wireguard.com/) | WireGuard | Article | Free | ~8 min |
| [Selecting and hardening remote access VPNs](https://media.defense.gov/2021/Sep/28/2002863184/-1/-1/0/CSI_SELECTING-HARDENING-REMOTE-ACCESS-VPNS-20210928.PDF) | NSA and CISA | Article | Free | ~20 min |
| [SP 800-77: Guide to IPsec VPNs](https://csrc.nist.gov/pubs/sp/800/77/r1/final) | NIST | Reference | Free | ~4 h |

## DNS security

Filtering, DNSSEC, encrypted DNS, sinkholes.

**Start with this:** [How DNSSEC works](https://www.cloudflare.com/learning/dns/dnssec/how-dnssec-works/). Follows the signatures from one record up to the root, so the chain of trust makes sense.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How DNSSEC works](https://www.cloudflare.com/learning/dns/dnssec/how-dnssec-works/) | Cloudflare | Article | Free | ~9 min |
| [What is DNSSEC?](https://www.youtube.com/watch?v=Fk2oejzgSVQ) | IBM Technology | Video | Free | 11 min |
| [How DNS works, a comic](https://dnsimple.com/comics/how-dns-works/) | DNSimple | Article | Free | ~20 min |
| [DNSViz, a tool that draws a domain's DNSSEC chain](https://dnsviz.net/) | DNSViz | Tool | Free | as needed |

## Network access control

802.1X, RADIUS, device checks, guest access.

**Start with this:** [How 802.1X works](https://www.youtube.com/watch?v=SdC3ppnanAE). The three parts of 802.1X and what passes between them when a device connects.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How 802.1X works](https://www.youtube.com/watch?v=SdC3ppnanAE) | CBT Nuggets | Video | Free | 8 min |
| [IEEE 802.1X](https://en.wikipedia.org/wiki/IEEE_802.1X) | Wikipedia | Article | Free | ~15 min |
| [PacketFence installation guide, free access control to try](https://www.packetfence.org/doc/PacketFence_Installation_Guide.html) | PacketFence | Reference | Free | as needed |

## Routing security

BGP, OSPF, route leaks and hijacks, RPKI.

**Start with this:** [RPKI and BGP hijacking explained](https://www.youtube.com/watch?v=B4PxAy_nKgc). How a route gets hijacked, and how signed route records help to stop it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is BGP hijacking?](https://www.cloudflare.com/learning/security/glossary/bgp-hijacking/) | Cloudflare | Article | Free | ~7 min |
| [Is BGP safe yet?](https://isbgpsafeyet.com/) | Cloudflare | Tool | Free | ~10 min |
| [RPKI and BGP hijacking explained](https://www.youtube.com/watch?v=B4PxAy_nKgc) | Technically U | Video | Free | 17 min |
| [RPKI documentation](https://rpki.readthedocs.io/en/latest/) | NLnet Labs | Reference | Free | ~3 h |
| [Routing security tutorials](https://manrs.org/resources/training/tutorials/) | MANRS | Course | Free | ~6 h |

## Intrusion detection and prevention

Signatures, anomalies, sensor placement, encrypted traffic.

**Start with this:** [Snort](https://tryhackme.com/room/snort). You run Snort in each of its modes, read captures with it and write your own rules.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Suricata quickstart](https://docs.suricata.io/en/latest/quickstart.html) | Suricata | Article | Free | ~4 min |
| [Snort](https://tryhackme.com/room/snort) | TryHackMe | Lab | Free account | 2 h |
| [SP 800-94: Guide to Intrusion Detection and Prevention Systems](https://csrc.nist.gov/pubs/sp/800/94/final) | NIST | Reference | Free | ~4 h |
| [IDS Fundamentals](https://tryhackme.com/room/idsfundamentals) | TryHackMe | Lab | $17/month | 1 h |
| [Working with IDS/IPS](https://academy.hackthebox.com/course/preview/working-with-idsips) | Hack The Box Academy | Course | $30/month | ~4 h |

## Web gateways and TLS inspection

Forward and reverse proxies, URL filtering, decryption.

**Start with this:** [What is a secure web gateway?](https://www.cloudflare.com/learning/access-management/what-is-a-secure-web-gateway/). What a web gateway checks, how it applies policies and where it fits in SASE.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is a secure web gateway?](https://www.cloudflare.com/learning/access-management/what-is-a-secure-web-gateway/) | Cloudflare | Article | Free | ~6 min |
| [How mitmproxy works](https://docs.mitmproxy.org/stable/concepts/how-mitmproxy-works/) | mitmproxy | Article | Free | ~8 min |
| [The security impact of HTTPS interception](https://jhalderm.com/pub/papers/interception-ndss17.pdf) | NDSS 2017 | Article | Free | ~40 min |

## DDoS and edge protection

Volumetric, protocol, and application floods, anycast, web application firewalls.

**Start with this:** [What is a DDoS attack?](https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/). Sorts attacks into volume, protocol and application floods, and explains how each is handled.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is a DDoS attack?](https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/) | Cloudflare | Article | Free | ~2 min |
| [DDoS attack explained](https://www.youtube.com/watch?v=ilhGh9CEIwM) | PowerCert | Video | Free | 6 min |
| [AWS best practices for DDoS resiliency](https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/aws-best-practices-ddos-resiliency.html) | AWS | Article | Free | ~1 h |
| [Core Rule Set documentation, for web application firewalls](https://coreruleset.org/docs/) | OWASP CRS | Reference | Free | ~3 h |

## Network automation

Vendor APIs, Ansible, Terraform, a source of truth.

**Start with this:** [Get started with Ansible network automation](https://www.youtube.com/watch?v=OWKPxAgh9DU). Has you running Ansible against a free Cisco lab router within fifteen minutes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Get started with Ansible network automation](https://www.youtube.com/watch?v=OWKPxAgh9DU) | NetworkChuck | Video | Free | 15 min |
| [Network getting started](https://docs.ansible.com/ansible/latest/network/getting_started/index.html) | Ansible | Article | Free | ~2 h |
| [Python for network engineers](https://pynet.twb-tech.com/free-python-course.html) | Kirk Byers | Course | Free | ~16 h |
| [NetBox documentation](https://netboxlabs.com/docs/netbox/) | NetBox | Reference | Free | as needed |

## Data center networks

VXLAN, EVPN, spine and leaf, load balancers.

**Start with this:** [EVPN VXLAN, learn the basics](https://www.youtube.com/watch?v=3zjf1dPB_Es). An hour on the basics of VXLAN tunnels and the EVPN control plane that runs them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [EVPN VXLAN, learn the basics](https://www.youtube.com/watch?v=3zjf1dPB_Es) | Netcademy | Video | Free | 57 min |
| [RFC 7938: BGP for routing in large data centers](https://datatracker.ietf.org/doc/html/rfc7938) | IETF | Article | Free | ~1 h |
| [Containerlab, network labs in containers](https://containerlab.dev/) | Containerlab | Tool | Free | as needed |

## SASE and zero trust access

ZTNA, secure web gateways, cloud access brokers, SD-WAN.

**Start with this:** [What is SASE?](https://www.youtube.com/watch?v=Opy9D-8eyVg). How SD-WAN, zero trust access and cloud access brokers fit together, in eight minutes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is ZTNA?](https://www.cloudflare.com/learning/access-management/what-is-ztna/) | Cloudflare | Article | Free | ~7 min |
| [What is SASE?](https://www.youtube.com/watch?v=Opy9D-8eyVg) | The CISO Perspective | Video | Free | 8 min |
| [What is zero trust network access?](https://www.youtube.com/watch?v=DLQAbJm4gFM) | The CISO Perspective | Video | Free | 8 min |
| [Replace your VPN, a learning path](https://developers.cloudflare.com/learning-paths/replace-vpn/concepts/) | Cloudflare | Course | Free | ~2 h |

## Micro-segmentation

East-west traffic, workload labels, policy models.

**Start with this:** [Microsegmentation in zero trust, part one](https://www.cisa.gov/resources-tools/resources/microsegmentation-zero-trust-part-one-introduction-and-planning). A planning guide: what to group first, what depends on what, and how to move in phases.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Introduction to microsegmentation](https://www.youtube.com/watch?v=A63LPLrc8No) | AlgoSec | Video | Free | 8 min |
| [Microsegmentation in zero trust, part one](https://www.cisa.gov/resources-tools/resources/microsegmentation-zero-trust-part-one-introduction-and-planning) | CISA | Article | Free | ~40 min |
| [Cilium network policy](https://docs.cilium.io/en/stable/security/policy/) | Cilium | Reference | Free | ~1 h |
