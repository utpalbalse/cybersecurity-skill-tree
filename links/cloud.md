# Cloud security

Secure what runs on someone else's computers.

## Cloud security basics

Who secures what, accounts, default settings.

**Start with this:** [Cloud Security Pitfalls](https://tryhackme.com/room/cloudsecuritypitfalls). The risks of moving to the cloud, and how a security team watches for them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model/) | AWS | Article | Free | ~4 min |
| [Cloud Security Pitfalls](https://tryhackme.com/room/cloudsecuritypitfalls) | TryHackMe | Lab | Free account | 30 min |
| [Security Guidance for cloud computing](https://cloudsecurityalliance.org/research/guidance) | Cloud Security Alliance | Book | Free account | ~10 h |
| [Cloud Security Fundamentals](https://tryhackme.com/room/cloudsecurityfundamentals) | TryHackMe | Lab | $17/month | 1 h |
| [Virtualization and cloud security](https://academy.hackthebox.com/course/preview/virtualization-and-cloud-security) | Hack The Box Academy | Course | $30/month | ~1 h |

## Cloud IAM

Policies, roles, trust, conditions, permission boundaries.

**Start with this:** [Become an IAM policy master](https://www.youtube.com/watch?v=YQsK4MtsELU). Goes through each kind of AWS policy and how they decide together. From 2018, so newer kinds are missing.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [How AWS decides to allow or deny a request](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) | AWS | Article | Free | ~3 min |
| [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) | AWS | Article | Free | ~10 min |
| [AWS IAM core concepts](https://www.youtube.com/watch?v=_ZCTvmaPgao) | Be A Better Dev | Video | Free | 22 min |
| [Become an IAM policy master](https://www.youtube.com/watch?v=YQsK4MtsELU) | AWS re:Invent | Video | Free | 56 min |
| [AWS Identity and Access Management](https://academy.hackthebox.com/course/preview/aws-identity-and-access-management) | Hack The Box Academy | Course | $30/month | ~1 h |

## Cloud networks

Virtual networks, security groups, private endpoints, egress.

**Start with this:** [AWS VPC and subnets for beginners](https://www.youtube.com/watch?v=TUTqYEZZUdc). Builds a virtual network with public and private subnets and a gateway.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Security best practices for your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-best-practices.html) | AWS | Article | Free | ~2 min |
| [AWS VPC and subnets for beginners](https://www.youtube.com/watch?v=TUTqYEZZUdc) | Sam Meech-Ward | Video | Free | 17 min |
| [Implement network security controls in Azure](https://learn.microsoft.com/en-us/training/paths/implement-network-security-controls-azure/) | Microsoft Learn | Course | Free | 2 h 50 min |

## Posture and guardrails

Misconfigurations, CSPM, CNAPP, organization policies.

**Start with this:** [Manage security posture by using Microsoft Defender for Cloud](https://learn.microsoft.com/en-us/training/paths/manage-security-posture-defender-cloud/). Sets up Defender for Cloud, then works through posture findings and compliance.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Service control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) | AWS | Article | Free | ~6 min |
| [Manage security posture by using Microsoft Defender for Cloud](https://learn.microsoft.com/en-us/training/paths/manage-security-posture-defender-cloud/) | Microsoft Learn | Course | Free | 3 h 35 min |
| [Prowler, open-source cloud security checks](https://github.com/prowler-cloud/prowler) | Prowler | Tool | Free | as needed |

## Infrastructure as code

Terraform, state, modules, drift.

**Start with this:** [Get started with Terraform on AWS](https://developer.hashicorp.com/terraform/tutorials/aws-get-started). Six short tutorials that create, change and destroy real infrastructure.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Infrastructure as code security](https://cheatsheetseries.owasp.org/cheatsheets/Infrastructure_as_Code_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~5 min |
| [Intro to IaC](https://tryhackme.com/room/introtoiac) | TryHackMe | Lab | Free account | 1 h 30 min |
| [Get started with Terraform on AWS](https://developer.hashicorp.com/terraform/tutorials/aws-get-started) | HashiCorp | Lab | Free | ~2 h |
| [Terraform course](https://www.youtube.com/watch?v=SLB_c_ayRMo) | freeCodeCamp | Video | Free | 2 h 20 min |
| [Checkov, for scanning infrastructure code](https://www.checkov.io/) | Prisma Cloud | Tool | Free | as needed |

## Cloud logging and detection

CloudTrail, activity logs, GuardDuty, flow logs.

**Start with this:** [AWS CloudTrail basics](https://www.youtube.com/watch?v=CXbdsp9ThvM). Creates a trail, then finds its events in S3 and CloudWatch.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is Amazon GuardDuty?](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html) | AWS | Article | Free | ~8 min |
| [AWS CloudTrail basics](https://www.youtube.com/watch?v=CXbdsp9ThvM) | Tiny Technical Tutor | Video | Free | 10 min |
| [Activity log in Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log) | Microsoft | Article | Free | ~20 min |
| [AWS CloudTrail](https://academy.hackthebox.com/course/preview/aws-cloudtrail-unveiling-aws-account-activity) | Hack The Box Academy | Course | $30/month | ~1 h |

## One provider in depth

The security services of AWS, Azure, or Google Cloud.

**Start with this:** [Security in the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html). AWS's own guide, organized by job: identity, detection, infrastructure, data and incidents.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Introduction to Azure security](https://learn.microsoft.com/en-us/azure/security/fundamentals/overview) | Microsoft | Article | Free | ~35 min |
| [Security in the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html) | AWS Well-Architected | Article | Free | ~4 h |
| [Secure Azure services and workloads with Microsoft Defender for Cloud](https://learn.microsoft.com/en-us/training/paths/secure-azure-services-workloads-defender-cloud/) | Microsoft Learn | Course | Free | 9 h |
| [AWS workshops](https://builder.aws.com/build/workshops) | AWS | Lab | Free account | as needed |

## Multi-account design

Organizations, landing zones, shared services.

**Start with this:** [Organizing your AWS environment using multiple accounts](https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html). Why to split work across accounts, and how to group them.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is an Azure landing zone?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/) | Microsoft | Article | Free | ~8 min |
| [AWS Control Tower overview and landing zone](https://www.youtube.com/watch?v=3-aaw-B1j8Y) | Digital Cloud Training | Video | Free | 11 min |
| [Organizing your AWS environment using multiple accounts](https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html) | AWS | Article | Free | ~2 h |

## Cloud attack paths

Role chaining, metadata services, exposed keys.

**Start with this:** [Protecting the instance metadata service](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html). How the second version of the metadata service protects a server's cloud keys, and how to require it.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Protecting the instance metadata service](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html) | AWS | Article | Free | ~10 min |
| [ATT&CK matrix for cloud](https://attack.mitre.org/matrices/enterprise/cloud/) | MITRE | Reference | Free | as needed |
| [Open cloud vulnerability and security issue database](https://www.cloudvulndb.org/) | Cloud VulnDB | Reference | Free | as needed |

## Serverless security

Functions, events, permissions.

**Start with this:** [Serverless security](https://cheatsheetseries.owasp.org/cheatsheets/Serverless_FaaS_Security_Cheat_Sheet.html). The main risks of functions and what to do about them, on one page.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Security in AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html) | AWS | Article | Free | ~2 min |
| [Serverless security](https://cheatsheetseries.owasp.org/cheatsheets/Serverless_FaaS_Security_Cheat_Sheet.html) | OWASP | Article | Free | ~4 min |
