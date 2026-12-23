# Supply chain and pipelines

Trust what you build with and what you ship.

## Open-source dependencies

Lock files, indirect packages, licenses, abandoned projects.

**Start with this:** [Vulnerable dependency management](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html). What to do when a library you use has a known flaw, case by case.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Vulnerable dependency management](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) | OWASP | Article | Free | ~15 min |
| [Open-source vulnerability database](https://osv.dev/) | OSV | Tool | Free | as needed |
| [Dependency graphs for open-source packages](https://deps.dev/) | Google | Tool | Free | as needed |
| [Dependency Management](https://tryhackme.com/room/dependencymanagement) | TryHackMe | Lab | $17/month | 2 h |

## Pipeline security

Runners, permissions, untrusted input, build isolation.

**Start with this:** [Top 10 CI/CD security risks](https://owasp.org/projects/top-10-cicd-security-risks). Ten ways that build pipelines get abused, each with what to do about it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [CI/CD security](https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~15 min |
| [Secure use of GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) | GitHub | Article | Free | ~20 min |
| [Intro to Pipeline Automation](https://tryhackme.com/room/introtopipelineautomation) | TryHackMe | Lab | Free account | 1 h |
| [Top 10 CI/CD security risks](https://owasp.org/projects/top-10-cicd-security-risks) | OWASP | Reference | Free | ~2 h |

## SBOMs

SPDX, CycloneDX, component data.

**Start with this:** [SBOM resources](https://www.cisa.gov/sbom). What a software bill of materials is, what it must contain and answers to common questions.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is an SBOM?](https://www.youtube.com/watch?v=zinD0CQlPBo) | The New Stack | Video | Free | 2 min |
| [SBOM resources](https://www.cisa.gov/sbom) | CISA | Reference | Free | ~1 h |
| [CycloneDX guides](https://cyclonedx.org/guides/) | CycloneDX | Reference | Free | ~3 h |
| [Syft, for generating SBOMs](https://github.com/anchore/syft) | Anchore | Tool | Free | as needed |

## Malicious packages

Typosquatting, account takeovers, install scripts.

**Start with this:** [Threats to npm and how they are handled](https://docs.npmjs.com/threats-and-mitigations). How accounts and package names get abused, and what npm does about each.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Trusted publishers on PyPI](https://docs.pypi.org/trusted-publishers/) | PyPI | Article | Free | ~2 min |
| [Threats to npm and how they are handled](https://docs.npmjs.com/threats-and-mitigations) | npm | Article | Free | ~3 min |
| [Reports of malicious packages](https://github.com/ossf/malicious-packages) | OpenSSF | Reference | Free | as needed |

## Signing and provenance

Sigstore, SLSA, attestations, reproducible builds.

**Start with this:** [SLSA, Sigstore and SBOMs together](https://www.youtube.com/watch?v=hF95PiItWtM). How three pieces fit together: SLSA levels, Sigstore signatures and SBOMs.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Signing and verifying container images with Cosign](https://www.youtube.com/watch?v=HLb1Q086u6M) | DevOps & AI Toolkit | Video | Free | 14 min |
| [SLSA, Sigstore and SBOMs together](https://www.youtube.com/watch?v=hF95PiItWtM) | NDC Conferences | Video | Free | 43 min |
| [Sigstore documentation](https://docs.sigstore.dev/) | Sigstore | Reference | Free | ~2 h |
| [SLSA, levels for build integrity](https://slsa.dev/) | OpenSSF | Reference | Free | ~2 h |
| [Reproducible builds](https://reproducible-builds.org/docs/) | Reproducible Builds | Article | Free | ~2 h |

## Supply chain risk

Supplier tiers, counterfeits, foreign ownership.

**Start with this:** [ICT supply chain security](https://www.cisa.gov/topics/information-communications-technology-supply-chain-security). What can go wrong at each stage of a product's life, and the US cyber agency's guides on it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [ICT supply chain security](https://www.cisa.gov/topics/information-communications-technology-supply-chain-security) | CISA | Reference | Free | ~2 h |
| [SP 800-161: Cybersecurity Supply Chain Risk Management](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final) | NIST | Reference | Free | as needed |

## Supporting open source

Maintainers, funding, governance, scorecards.

**Start with this:** [Open source guides](https://opensource.guide/). How projects are run: starting, finding contributors, governance, money and security.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The XZ Utils backdoor](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Wikipedia | Article | Free | ~10 min |
| [Best practices badge criteria](https://www.bestpractices.dev/en) | OpenSSF | Reference | Free | ~1 h |
| [Open source guides](https://opensource.guide/) | GitHub | Article | Free | ~4 h |
| [OpenSSF Scorecard](https://scorecard.dev/) | OpenSSF | Tool | Free | as needed |

## Secure updates

Update frameworks, rollback protection, key compromise.

**Start with this:** [The Update Framework](https://theupdateframework.io/). A design for updates that holds even if a signing key or the server is taken over.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The Update Framework](https://theupdateframework.io/) | TUF | Reference | Free | ~2 h |
| [Uptane, secure updates for vehicles](https://uptane.org/) | Uptane | Reference | Free | ~2 h |
