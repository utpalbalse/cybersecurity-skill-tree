# Cryptography

Protect data with math, and use it without mistakes.

## Using cryptography correctly

Authenticated encryption, nonces, key derivation, good libraries.

**Start with this:** [Libsodium documentation](https://doc.libsodium.org/). A library that makes the safe choices for you, with a page for each job. Start at its quickstart.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Tink, a crypto library that is hard to misuse](https://developers.google.com/tink) | Google | Reference | Free | ~2 h |
| [Libsodium documentation](https://doc.libsodium.org/) | libsodium | Reference | Free | ~3 h |
| [Real-World Cryptography](https://www.manning.com/books/real-world-cryptography) | Manning | Book | $55 | ~20 h |

## Certificates at scale

Private authorities, revocation, short lifetimes, ACME.

**Start with this:** [Everything you should know about certificates and PKI](https://smallstep.com/blog/everything-pki/). Explains certificates from the ground up: formats, authorities, lifetimes and use inside a company.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How Let's Encrypt works](https://letsencrypt.org/how-it-works/) | Let's Encrypt | Article | Free | ~3 min |
| [What is public key infrastructure?](https://www.youtube.com/watch?v=0ctat6RBrFo) | IBM Technology | Video | Free | 9 min |
| [Everything you should know about certificates and PKI](https://smallstep.com/blog/everything-pki/) | Smallstep | Article | Free | ~45 min |
| [step-ca, a private certificate authority to run yourself](https://smallstep.com/docs/step-ca/) | Smallstep | Tool | Free | ~2 h |
| [Public key infrastructure](https://academy.hackthebox.com/course/preview/public-key-infrastructure) | Hack The Box Academy | Course | $30/month | ~1 h |

## The math behind it

Modular arithmetic, finite fields, elliptic curves, lattices.

**Start with this:** [Modular arithmetic course](https://cryptohack.org/courses/modular/course_details/). Starts from the arithmetic of a clock and has you solve small problems along the way.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Lattice-based cryptography: the tricky math of dots](https://www.youtube.com/watch?v=QDdOoYdb748) | Chalk Talk | Video | Free | 9 min |
| [Elliptic curves](https://www.youtube.com/watch?v=NF1pwjL9-DE) | Computerphile | Video | Free | 9 min |
| [Elliptic curve cryptography: a gentle introduction](https://andrea.corbellini.blog/2015/05/17/elliptic-curve-cryptography-a-gentle-introduction/) | Andrea Corbellini | Article | Free | ~15 min |
| [Modular arithmetic course](https://cryptohack.org/courses/modular/course_details/) | CryptoHack | Lab | Free account | ~4 h |
| [A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/) | Boneh and Shoup | Book | Free | ~100 h |

## Key management

KMS, HSMs, envelope encryption, rotation, key ceremonies.

**Start with this:** [Key management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html). Choosing, storing and rotating keys, and what to do when one leaks.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html) | AWS | Article | Free | ~2 min |
| [Envelope encryption explained](https://www.youtube.com/watch?v=OPCzAwY3Wj4) | CloudWolf AWS | Video | Free | 5 min |
| [Key management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) | OWASP | Article | Free | ~20 min |
| [Root key signing ceremonies](https://www.iana.org/dnssec/ceremonies) | IANA | Reference | Free | ~30 min |
| [SP 800-57: Recommendation for Key Management](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) | NIST | Reference | Free | ~5 h |

## Attacking cryptography

Padding oracles, nonce reuse, weak randomness, timing.

**Start with this:** [SafeCurves, choosing safe elliptic curves](https://safecurves.cr.yp.to/). How standard curves get used wrongly, and what makes a curve easier to use safely.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [SafeCurves, choosing safe elliptic curves](https://safecurves.cr.yp.to/) | Bernstein and Lange | Reference | Free | ~1 h |
| [SP 800-90B: Entropy sources for random numbers](https://csrc.nist.gov/pubs/sp/800/90/b/final) | NIST | Reference | Free | ~3 h |

## Protocol design

Key agreement, forward secrecy, replay, state.

**Start with this:** [The Double Ratchet algorithm](https://signal.org/docs/specifications/doubleratchet/). Signal's own description of how every message gets a new key, and why.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Double ratchet messaging encryption](https://www.youtube.com/watch?v=9sO2qdTci-s) | Computerphile | Video | Free | 12 min |
| [The Double Ratchet algorithm](https://signal.org/docs/specifications/doubleratchet/) | Signal | Article | Free | ~40 min |
| [The Noise Protocol Framework](https://noiseprotocol.org/noise.html) | Trevor Perrin | Reference | Free | ~2 h |
| [RFC 8446: TLS 1.3](https://datatracker.ietf.org/doc/html/rfc8446) | IETF | Reference | Free | ~5 h |

## Privacy-preserving computation

Zero-knowledge proofs, multiparty and homomorphic computation.

**Start with this:** [Zero-knowledge proofs in five levels of difficulty](https://www.youtube.com/watch?v=fOGdb1CTu5c). One idea explained five times, from a child up to an expert.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Zero-knowledge proofs](https://www.youtube.com/watch?v=HUs1bH85X9I) | Computerphile | Video | Free | 10 min |
| [Zero-knowledge proofs in five levels of difficulty](https://www.youtube.com/watch?v=fOGdb1CTu5c) | WIRED | Video | Free | 22 min |
| [A Pragmatic Introduction to Secure Multi-Party Computation](https://securecomputation.org/) | Evans, Kolesnikov and Rosulek | Book | Free | ~12 h |
| [Zero knowledge proofs course](https://rdi.berkeley.edu/zk-learning/) | UC Berkeley and others | Course | Free | ~40 h |

## Post-quantum migration

ML-KEM, ML-DSA, SLH-DSA, hybrid modes, deadlines.

**Start with this:** [Timelines for migration to post-quantum cryptography](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines). Three dates to plan around, 2028, 2031 and 2035, and what to have done by each.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Timelines for migration to post-quantum cryptography](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) | UK NCSC | Article | Free | ~20 min |
| [From NIST standards to action: a year of migration](https://www.youtube.com/watch?v=yICLRjLum9g) | PQShield | Video | Free | 37 min |
| [FIPS 203: ML-KEM](https://csrc.nist.gov/pubs/fips/203/final) | NIST | Reference | Free | ~2 h |
| [Post-quantum cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography) | NIST | Reference | Free | as needed |
| [Open Quantum Safe, libraries to try](https://openquantumsafe.org/) | Open Quantum Safe | Tool | Free | as needed |

## Implementing cryptography

Constant-time code, test vectors, FIPS 140-3.

**Start with this:** [Why constant-time crypto?](https://www.bearssl.org/constanttime.html). Why timing leaks keys, what compilers do to careful code, and how each algorithm copes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Why constant-time crypto?](https://www.bearssl.org/constanttime.html) | Thomas Pornin | Article | Free | ~45 min |
| [Wycheproof test vectors](https://github.com/C2SP/wycheproof) | C2SP | Tool | Free | as needed |
| [Cryptographic Module Validation Program](https://csrc.nist.gov/projects/cryptographic-module-validation-program) | NIST | Reference | Free | as needed |

## Formal verification

Models, proofs, ProVerif, Tamarin, TLA+.

**Start with this:** [Learn TLA+](https://learntla.com/). Teaches you to write a design down so that a computer can check it. Still being finished.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [The TLA+ video course](https://lamport.azurewebsites.net/video/videos.html) | Leslie Lamport | Course | Free | ~4 h |
| [The Tamarin manual](https://tamarin-prover.com/manual/master/book/001_introduction.html) | Tamarin Prover | Reference | Free | ~8 h |
| [Learn TLA+](https://learntla.com/) | Hillel Wayne | Book | Free | ~10 h |
| [Software Foundations](https://softwarefoundations.cis.upenn.edu/) | University of Pennsylvania | Book | Free | ~100 h |
