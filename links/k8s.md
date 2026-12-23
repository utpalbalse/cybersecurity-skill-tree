# Containers and Kubernetes

Run many workloads on shared machines, safely.

## Containers

Images, layers, registries, namespaces, cgroups.

**Start with this:** [Docker tutorial for beginners](https://www.youtube.com/watch?v=3c-iBn73dDE). Images, everyday commands, Compose and writing a Dockerfile, shown step by step.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Intro to Docker](https://tryhackme.com/room/introtodockerk8pdqk) | TryHackMe | Lab | Free account | 35 min |
| [Docker tutorial for beginners](https://www.youtube.com/watch?v=3c-iBn73dDE) | TechWorld with Nana | Video | Free | 2 h 45 min |
| [Get started with Docker](https://docs.docker.com/learn/) | Docker | Article | Free | ~3 h |
| [Play with Docker, a free playground](https://labs.play-with-docker.com/) | Docker | Lab | Free account | as needed |

## Image security

Base images, scanning, minimal images, signing.

**Start with this:** [Building best practices](https://docs.docker.com/build/building/best-practices/). Which base image to pick, how to keep an image small and when to rebuild it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Docker security](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~15 min |
| [Building best practices](https://docs.docker.com/build/building/best-practices/) | Docker | Article | Free | ~20 min |
| [Trivy, for scanning images and code](https://trivy.dev/) | Aqua Security | Tool | Free | as needed |
| [Container Hardening](https://tryhackme.com/room/containerhardening) | TryHackMe | Lab | $17/month | 40 min |

## Kubernetes basics

Pods, deployments, services, the control plane.

**Start with this:** [Kubernetes tutorial for beginners](https://www.youtube.com/watch?v=X48VuDVv0do). Components, architecture, kubectl and YAML files, then a full demo.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Kubernetes for Everyone](https://tryhackme.com/room/kubernetesforyouly) | TryHackMe | Lab | Free account | 1 h |
| [Learn Kubernetes basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) | Kubernetes | Lab | Free | ~3 h |
| [Kubernetes tutorial for beginners](https://www.youtube.com/watch?v=X48VuDVv0do) | TechWorld with Nana | Video | Free | 3 h 35 min |
| [Introduction to Kubernetes](https://training.linuxfoundation.org/training/introduction-to-kubernetes/) | Linux Foundation | Course | Free account | ~35 h |

## Container escapes

Privileged containers, host mounts, kernel bugs.

**Start with this:** [Pod security standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/). Three levels of restriction for pods, with the exact settings that each one forbids.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Running Docker without root](https://docs.docker.com/engine/security/rootless/) | Docker | Article | Free | ~3 min |
| [Pod security standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) | Kubernetes | Reference | Free | ~6 min |

## Cluster access control

RBAC, service accounts, admission control.

**Start with this:** [K8s Best Security Practices](https://tryhackme.com/room/k8sbestsecuritypractices). Service accounts, roles and access to the API, then a practical on a cluster.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) | Kubernetes | Article | Free | ~7 min |
| [Kubernetes RBAC explained](https://www.youtube.com/watch?v=iE9Qb8dHqWI) | Anton Putra | Video | Free | 23 min |
| [Kubernetes security](https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~40 min |
| [K8s Best Security Practices](https://tryhackme.com/room/k8sbestsecuritypractices) | TryHackMe | Lab | Free account | 1 h |

## Cluster networking

Network policies, ingress, service mesh, mutual TLS.

**Start with this:** [Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/). When a pod is isolated and when it isn't, with a default-deny policy to copy.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) | Kubernetes | Reference | Free | ~15 min |
| [Kubernetes network policies explained](https://www.youtube.com/watch?v=18FEA5xXBGY) | DevOps & AI Toolkit | Video | Free | 19 min |
| [Istio security concepts](https://istio.io/latest/docs/concepts/security/) | Istio | Article | Free | ~20 min |
| [Network policy editor](https://editor.networkpolicy.io/) | Isovalent | Lab | Free | ~30 min |

## Runtime security

seccomp, AppArmor, eBPF, Falco.

**Start with this:** [K8s Runtime Security](https://tryhackme.com/room/k8sruntimesecurity). Kubernetes auditing first, then Falco catching events as they happen.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Falco for Kubernetes runtime security](https://www.youtube.com/watch?v=C8ephsD1_fM) | Sysdig | Video | Free | 9 min |
| [Restrict a container's system calls with seccomp](https://kubernetes.io/docs/tutorials/security/seccomp/) | Kubernetes | Lab | Free | ~15 min |
| [K8s Runtime Security](https://tryhackme.com/room/k8sruntimesecurity) | TryHackMe | Lab | Free account | 1 h |
| [Falco documentation](https://falco.org/docs/) | Falco | Reference | Free | ~2 h |
| [Tetragon documentation](https://tetragon.io/docs/) | Isovalent | Reference | Free | ~2 h |

## Secure cluster operations

GitOps, upgrades, secrets, shared clusters.

**Start with this:** [Kubernetes hardening guide](https://media.defense.gov/2022/Aug/29/2003066362/-1/-1/0/CTR_KUBERNETES_HARDENING_GUIDANCE_1.2_20220829.PDF). Pod settings, network separation, access, logging and upgrades, from two US agencies.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Multi-tenancy](https://kubernetes.io/docs/concepts/security/multi-tenancy/) | Kubernetes | Article | Free | ~20 min |
| [Kubernetes hardening guide](https://media.defense.gov/2022/Aug/29/2003066362/-1/-1/0/CTR_KUBERNETES_HARDENING_GUIDANCE_1.2_20220829.PDF) | NSA and CISA | Article | Free | ~2 h |
| [Argo CD documentation](https://argo-cd.readthedocs.io/en/stable/) | Argo | Reference | Free | ~2 h |
| [Secure GitOps](https://tryhackme.com/room/securegitops) | TryHackMe | Lab | $17/month | 1 h |
