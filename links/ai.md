# AI security

Secure AI systems, and the work they do.

## How AI models work

Training, inference, tokens, embeddings, retrieval, agents.

**Start with this:** [AI Models & Data](https://tryhackme.com/room/aimodelsdata). What training data is, how a model is built and why it is hard to see inside one.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [But what is a neural network?](https://www.youtube.com/watch?v=aircAruvnKk) | 3Blue1Brown | Video | Free | 19 min |
| [AI Models & Data](https://tryhackme.com/room/aimodelsdata) | TryHackMe | Lab | Free account | 1 h |
| [LLM course](https://huggingface.co/learn/llm-course/chapter1/1) | Hugging Face | Course | Free | ~40 h |
| [Practical Deep Learning for Coders](https://course.fast.ai/) | fast.ai | Course | Free | ~60 h |

## LLM application security

OWASP Top 10 for LLM applications, data leakage, unsafe output handling.

**Start with this:** [Top 10 risks for LLM applications](https://genai.owasp.org/llm-top-10/). Ten risks, from prompt injection to unbounded consumption, each with ways to prevent it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [LLM Security](https://tryhackme.com/room/llmsecurity) | TryHackMe | Lab | Free account | 1 h |
| [Top 10 risks for LLM applications](https://genai.owasp.org/llm-top-10/) | OWASP | Reference | Free | ~2 h |
| [AI security fundamentals](https://learn.microsoft.com/en-us/training/paths/ai-security-fundamentals/) | Microsoft Learn | Course | Free | 2 h 10 min |

## Prompt injection

Direct and indirect injection, jailbreaks, hidden instructions.

**Start with this:** [Preventing prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). Direct and indirect injection with examples, and layers of defense.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection) | UK NCSC | Article | Free | ~8 min |
| [Preventing prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) | OWASP | Article | Free | ~20 min |

## Attacks on models

Evasion, poisoning, extraction, membership inference, MITRE ATLAS.

**Start with this:** [AI 100-2: Adversarial machine learning, a taxonomy](https://csrc.nist.gov/pubs/ai/100/2/e2025/final). Names and sorts the attacks on models, so the rest of the field is easier to read.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AI 100-2: Adversarial machine learning, a taxonomy](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) | NIST | Reference | Free | ~4 h |
| [ATLAS, a knowledge base of threats to AI systems](https://atlas.mitre.org/) | MITRE | Reference | Free | as needed |

## AI governance

NIST AI RMF, ISO/IEC 42001, EU AI Act, inventories.

**Start with this:** [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework). The US framework for managing AI risk, with a playbook of actions. A 2.0 draft came out in December 2026.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | NIST | Reference | Free | ~3 h |
| [The EU AI Act explained](https://artificialintelligenceact.eu/) | Future of Life Institute | Reference | Free | ~3 h |
| [ISO/IEC 42001](https://www.iso.org/standard/42001) | ISO | Reference | CHF 225 | ~4 h |

## Protecting AI infrastructure

Model weights, GPU clusters, notebooks, secrets.

**Start with this:** [Deploying AI systems securely](https://media.defense.gov/2024/Apr/15/2003439257/-1/-1/0/CSI-DEPLOYING-AI-SYSTEMS-SECURELY.PDF). Advice from several governments on protecting the setup, the model weights and daily use.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Deploying AI systems securely](https://media.defense.gov/2024/Apr/15/2003439257/-1/-1/0/CSI-DEPLOYING-AI-SYSTEMS-SECURELY.PDF) | NSA and partners | Article | Free | ~20 min |
| [Secure AI Framework](https://saif.google/) | Google | Reference | Free | ~1 h |
| [Securing AI model weights](https://www.rand.org/pubs/research_reports/RRA2849-1.html) | RAND | Article | Free | ~4 h |

## Retrieval and data access

Vector stores, permissions, poisoning, tenant separation.

**Start with this:** [Vector and embedding weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/). Five risks of shared vector stores, such as one customer seeing another's data, with fixes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Vector and embedding weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) | OWASP | Article | Free | ~5 min |
| [Document-level access control for search](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview) | Microsoft | Article | Free | ~20 min |
| [RAG Security Fundamentals](https://tryhackme.com/room/ragsecurityfundamentals) | TryHackMe | Lab | $17/month | 30 min |

## Guardrails and monitoring

Input and output checks, policies, abuse signals.

**Start with this:** [NeMo Guardrails](https://docs.nvidia.com/nemo/guardrails/about-nemo-guardrails-library/overview). A free library for checking what goes into a model and what comes out of it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is Azure AI Content Safety?](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview) | Microsoft | Article | Free | ~8 min |
| [NeMo Guardrails](https://docs.nvidia.com/nemo/guardrails/about-nemo-guardrails-library/overview) | NVIDIA | Reference | Free | ~3 h |
| [Prompt Defence](https://tryhackme.com/room/promptdefence) | TryHackMe | Lab | $17/month | 45 min |

## Securing AI agents

Tool permissions, MCP servers, tool poisoning, memory, approvals.

**Start with this:** [AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html). Least privilege for tools, safe memory and human approval for risky steps.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AI agent security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~20 min |
| [Security best practices for MCP](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) | MCP | Article | Free | ~20 min |
| [Top 10 for agentic applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) | OWASP | Reference | Free | ~1 h |
| [Agentic Fundamentals](https://tryhackme.com/room/agenticfundamentals) | TryHackMe | Lab | Free account | 1 h |

## AI red teaming

Goals, harms, test sets, automation.

**Start with this:** [AI 600-1: Generative AI risk profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf). Describes twelve risks of generative AI, so you know what to test for.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [AI 600-1: Generative AI risk profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) | NIST | Reference | Free | ~2 h |
| [Inspect, a framework for evaluating models](https://inspect.aisi.org.uk/) | UK AI Security Institute | Tool | Free | ~4 h |

## Model supply chain

Model files, datasets, provenance, licenses.

**Start with this:** [Why pickle files are risky](https://huggingface.co/docs/hub/security-pickle). Why loading a model file can run someone else's code, and what to use instead.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Machine learning bill of materials](https://cyclonedx.org/capabilities/mlbom/) | CycloneDX | Reference | Free | ~2 min |
| [Why pickle files are risky](https://huggingface.co/docs/hub/security-pickle) | Hugging Face | Article | Free | ~7 min |
| [Securing the AI Supply Chain](https://tryhackme.com/room/securing-the-ai-supplychain) | TryHackMe | Lab | $17/month | 1 h |
