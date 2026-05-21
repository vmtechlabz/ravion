import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Settings2, BarChart4, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface SolutionData {
  title: string;
  subtitle: string;
  roi: string;
  roiLabel: string;
  description: string;
  techStack: string[];
  features: { title: string; description: string }[];
  methodology: { step: string; title: string; description: string }[];
}

const solutionsData: Record<string, SolutionData> = {
  "public-cloud": {
    title: "Public Cloud & Modern Infrastructure",
    subtitle: "Accelerate your cloud journey with strategic migration and modernization.",
    roi: "45%",
    roiLabel: "Infrastructure Cost Savings",
    description: "Our cloud consulting helps enterprise organizations move away from costly on-premises data centers to elastic, scalable hyperscaler networks on AWS and Microsoft Azure. We specialize in building automated backup strategies, multi-region database failovers, and optimizing billing rules to eliminate egress spikes.",
    techStack: ["Amazon Web Services (AWS)", "Microsoft Azure", "Terraform & Pulumi", "Kubernetes (EKS & AKS)", "Docker", "GitHub Actions"],
    features: [
      { title: "Declarative Infrastructure", description: "Define your entire compute, network, and firewall rules inside code repos. Eliminate console drift completely and ensure identical dev, staging, and production environments." },
      { title: "Active-Active Disaster Recovery", description: "Design low-latency database replication and automated failover scripts to guarantee 99.99% availability even during regional cloud outages." },
      { title: "Egress Cost Optimization", description: "Configure custom edge routing rules, content delivery caches, and express colocation links to cut raw egress network billing by up to 60%." }
    ],
    methodology: [
      { step: "01", title: "Discovery & Audit", description: "Run automated network sweeps to map active workloads, dependency chains, and resource usage statistics." },
      { step: "02", title: "Architecture Blueprinting", description: "Draft the target multi-cloud environment topology, specifying VPC setups, IAM mappings, and databases." },
      { step: "03", title: "Sandbox Testing (ATC)", description: "Spin up a replica configuration inside our Cyber Range sandbox to test throughput, scale boundaries, and failure plays." },
      { step: "04", title: "Phased Deployment", description: "Execute automated Terraform scripts to build cloud instances and sync databases with zero downtime transitions." }
    ]
  },
  "modern-workplace": {
    title: "Modern Workplace Ecosystem",
    subtitle: "Empower your teams with secure, collaborative, and productive digital environments.",
    roi: "75%",
    roiLabel: "Onboarding Latency Reduction",
    description: "Modern work requires accessing documents and teams securely from any location, without the hurdle of legacy corporate VPNs. We build modern workplace solutions based on Microsoft 365, combining advanced identity mapping, Intune device policies, and automated provisioning.",
    techStack: ["Microsoft 365 Suite", "Microsoft Intune", "Windows Autopilot", "Microsoft Teams Enterprise", "Power Automate", "Azure Active Directory"],
    features: [
      { title: "Zero-Touch Provisioning", description: "Ship hardware directly to employee homes. Upon first log-in, Intune installs all required profiles, applications, and corporate certificates automatically." },
      { title: "Conditional Access Compliance", description: "Grant document permissions dynamically based on user identity, device health, active antivirus verification, and login geography." },
      { title: "Unified Collaboration", description: "Align global workforces on a structured Teams tenant. Eliminate data sprawl and document duplicates through strict folder governance rules." }
    ],
    methodology: [
      { step: "01", title: "Tenant Audit", description: "Evaluate your active M365 settings, license tiers, custom plugins, and compliance configurations." },
      { step: "02", title: "Identity Modeling", description: "Establish group hierarchies, custom security parameters, and specify multi-factor authentication (MFA) rules." },
      { step: "03", title: "Intune Profile Setup", description: "Declare the corporate operating system base layers, application lists, and antivirus settings inside the Intune portal." },
      { step: "04", title: "Employee Launch", description: "Distribute training materials, coordinate the Autopilot enrollment keys, and push automated provisioning live." }
    ]
  },
  "sam": {
    title: "Software Asset Management (SAM)",
    subtitle: "Optimize software spend and ensure strict licensing compliance.",
    roi: "$2.4M",
    roiLabel: "Average Saved on Audits & SaaS Sprawl",
    description: "Uncontrolled SaaS subscriptions and unutilized Tier 1 developer licenses drain millions from IT budgets annually. Our SAM solutions implement ongoing discovery agents, usage telemetry trackers, and prepare your organization to defend against vendor compliance audits.",
    techStack: ["Snow License Manager", "Flexera", "ServiceNow SAM Hub", "Custom Telemetry Scripts", "API Integrations", "SaaS License Portals"],
    features: [
      { title: "Automated SaaS Discovery", description: "Scan domain authentications and card histories to map every active software license, identifying duplicate services across departments." },
      { title: "Dynamic Seat Reclamation", description: "Track active telemetry. If an employee has not launched a high-tier product in 90 days, the license is revoked and put back into the pool automatically." },
      { title: "Audit Defence Shield", description: "Proactively verify software deployment figures against purchased entitlements to resolve licensing deficits before audits begin." }
    ],
    methodology: [
      { step: "01", title: "Inventory Scan", description: "Install non-intrusive discovery scripts across all corporate endpoints and servers to compile an active software catalog." },
      { step: "02", title: "Entitlement Review", description: "Upload historical purchase orders, enterprise agreements, and SaaS bills to build a master entitlement sheet." },
      { step: "03", title: "Compliance Comparison", description: "Cross-reference actual installations against entitlements to flag compliance deficits and license surpluses." },
      { step: "04", title: "Procurement Negotiation", description: "Restructure vendor contracts using active usage telemetry to negotiate true utility-based payment rates." }
    ]
  },
  "security": {
    title: "Security & Zero Trust Architectures",
    subtitle: "Defend your enterprise against sophisticated threats with robust cyber defenses.",
    roi: "100%",
    roiLabel: "FIDO2 Phishing-Resistant Protection",
    description: "Static firewalls cannot block modern automated threat scripts. We build Zero Trust architectures based on the principle of continuous explicit verification. We isolate threats, limit privileges dynamically, and manage real-time event logs inside secure cloud SIEM systems.",
    techStack: ["Microsoft Sentinel", "FIDO2 Security Keys", "CrowdStrike Falcon", "Cloudflare Access", "Okta & Azure AD", "HashiCorp Vault"],
    features: [
      { title: "Identity-Centric Authentication", description: "Enforce hardware-backed MFA keys (FIDO2) that are immune to phishing proxies and credential-stuffing bots." },
      { title: "Network Microsegmentation", description: "Isolate databases and compute clusters inside secure microzones, requiring explicit authentication to traverse." },
      { title: "SIEM Behavioral Defense", description: "Deploy local machine learning models that analyze user system calls and isolate suspicious endpoints within milliseconds." }
    ],
    methodology: [
      { step: "01", title: "Security Baseline Review", description: "Assess authentication layers, active domain roles, network perimeter configs, and backup integrity." },
      { step: "02", title: "Identity Consolidation", description: "Transition all logins to a central identity provider, enabling hardware keys and conditional policies." },
      { step: "03", title: "Microzone Partitioning", description: "Configure software-defined perimeters and restrict database paths to authorized service principals only." },
      { step: "04", title: "Cyber Range Exercises", description: "Launch simulated ransomware attacks inside a sandbox environment to validate defensive configurations." }
    ]
  },
  "ai-data": {
    title: "AI, Machine Learning & Data Systems",
    subtitle: "Unlock the value of enterprise data with advanced AI and analytics.",
    roi: "10x",
    roiLabel: "Increase in Process Optimization",
    description: "Enterprise AI success depends entirely on retrieval quality and system security. We design secure RAG pipelines, optimize vector databases with metadata logic, and deploy stateful agentic loops that execute multi-step database actions with strict RBAC permission gates.",
    techStack: ["Python / PyTorch", "Databricks & Snowflake", "LangChain & LlamaIndex", "Pinecone & pgvector", "Apache Kafka", "Docker & Kubernetes"],
    features: [
      { title: "Stateful Agentic Loops", description: "Deploy autonomous software agents that can write queries, scan files, and access secure APIs to reconcile business operations." },
      { title: "Metadata-Driven RAG", description: "Label vector embeddings with role classification tags, ensuring agents only retrieve documents the calling user is authorized to read." },
      { title: "Prompt Guardrail Engines", description: "Enforce runtime input filtering models to intercept indirect prompt injections and prevent unauthorized command execution." }
    ],
    methodology: [
      { step: "01", title: "Data Pipelines Audit", description: "Evaluate database structures, storage logs, data compliance constraints, and clean ingestion scripts." },
      { step: "02", title: "Vector Store Design", description: "Set up vector storage nodes, select embedding models, and implement custom chunking strategies." },
      { step: "03", title: "Agent Sandbox Building", description: "Write LLM agents, specify API boundaries, and launch them in secure, isolated virtualization sandboxes." },
      { step: "04", title: "Adversarial Tuning", description: "Run automated scripts to stress-test the LLM, evaluate prompt leakage vectors, and deploy safeguards." }
    ]
  },
  "atc": {
    title: "Advanced Technology Center (ATC)",
    subtitle: "A collaborative ecosystem for research, testing, and proof of concepts.",
    roi: "0",
    roiLabel: "Unvalidated Configuration Outages",
    description: "Our ATC is a dedicated virtual laboratory environment designed to build staging twins of enterprise networks. Here, we run automated throughput limits, validate new security products, and simulate cyber attacks with zero disruption to your daily operations.",
    techStack: ["Kubernetes Sandboxes", "Traffic Simulators", "Malware Test Pools", "Cloud Emulator Nodes", "Terraform Mock Servers", "Performance Monitors"],
    features: [
      { title: "Active Cyber Range", description: "Simulate zero-day ransomware incidents and phishing exploits to test SOC team response speeds and disaster playbooks." },
      { title: "Cloud Architecture Mocking", description: "Verify Terraform deployments, database failover latencies, and cross-region replication limits before going live." },
      { title: "Technology Validation Labs", description: "Evaluate competitor enterprise software products side-by-side to choose solutions based on raw benchmark data." }
    ],
    methodology: [
      { step: "01", title: "Sandbox Cloning", description: "Duplicate network topology maps, Active Directory rules, and compute structures inside the ATC system." },
      { step: "02", title: "Test Plan Specification", description: "Define key metrics to evaluate, such as failover latencies, malware block rates, or query throughput limits." },
      { step: "03", title: "Adversarial Execution", description: "Trigger network traffic spikes, cloud disconnects, or malware payloads to monitor sandbox stability." },
      { step: "04", title: "Blueprint Certification", description: "Compile testing findings, apply optimizations, and certify the Terraform scripts for production release." }
    ]
  }
};

export default async function SolutionDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = solutionsData[slug];

  if (!data) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen flex-col items-center justify-center bg-brand-bg pt-32 pb-24 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6">Solution Not Found</h1>
          <p className="text-brand-muted text-lg max-w-2xl">
            We couldn't find the solution you're looking for.
          </p>
          <Link href="/solutions" className="mt-8">
            <Button>Explore Solutions</Button>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Header Section */}
        <section className="container mx-auto px-6 mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-accent-blue/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <Link 
            href="/solutions" 
            className="inline-flex items-center gap-2 text-sm text-brand-muted hover:text-brand-text transition-colors mb-8 group relative z-10"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Solutions
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-8">
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-brand-text mb-6 leading-tight">
                {data.title}
              </h1>
              <p className="text-brand-muted text-lg leading-relaxed max-w-2xl">
                {data.description}
              </p>
            </div>
            
            <div className="lg:col-span-4">
              <div className="glass rounded-3xl p-8 border-brand-text/10 bg-gradient-to-br from-brand-secondary to-brand-primary text-center">
                <div className="text-4xl md:text-5xl font-black text-brand-accent-blue mb-2">{data.roi}</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-text mb-1">{data.roiLabel}</div>
                <div className="text-[10px] text-brand-muted">Validated by actual client reviews</div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Tech Stack Row */}
        <section className="container mx-auto px-6 mb-20 relative z-10 max-w-6xl">
          <div className="glass rounded-2xl p-6 border-brand-text/5 flex flex-wrap items-center gap-4 bg-brand-primary/50">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5 mr-2">
              <Cpu className="w-4 h-4 text-brand-accent-cyan" /> Core Stack:
            </span>
            {data.techStack.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-text/5 text-brand-text border border-brand-text/5">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Features Capabilities Section */}
        <section className="container mx-auto px-6 mb-24 relative z-10 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text mb-3">Key Technical Capabilities</h2>
            <p className="text-brand-muted">Engineering protocols and custom controls we build into your environment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.features.map((feature, index) => (
              <div key={index} className="glass rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300 border-brand-text/5">
                <div className="w-10 h-10 rounded-xl bg-brand-accent-cyan/10 flex items-center justify-center mb-6 border border-brand-accent-cyan/20">
                  <ShieldCheck className="w-5 h-5 text-brand-accent-cyan" />
                </div>
                <h3 className="text-lg font-bold text-brand-text mb-3">{feature.title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology Flow Steps */}
        <section className="container mx-auto px-6 mb-24 relative z-10 max-w-5xl">
          <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/10">
            <div className="flex items-center gap-2 mb-10">
              <Settings2 className="w-5 h-5 text-brand-accent-blue" />
              <h3 className="text-lg font-bold text-brand-text">How We Deliver (Deployment Framework)</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {data.methodology.map((m) => (
                <div key={m.step} className="space-y-4">
                  <div className="text-3xl font-black text-brand-accent-blue/30 border-b border-brand-text/10 pb-2">
                    {m.step}
                  </div>
                  <h4 className="font-bold text-brand-text text-sm">{m.title}</h4>
                  <p className="text-brand-muted text-xs leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Schedule Section */}
        <section className="container mx-auto px-6">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5 text-center"></div>
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Ready to evaluate your {data.title.toLowerCase()}?
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-xl mx-auto">
              Schedule a design session with our certified architects to run a telemetry scan or deploy a sandbox proof of concept.
            </p>
            <div className="flex items-center justify-center gap-4 relative z-10">
              <Link href="/contact">
                <Button size="lg">
                  Schedule Consultation <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
