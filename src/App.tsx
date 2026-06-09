import { BookingDialog, CALENDAR_BOOKING_URL } from "@/components/booking-dialog";
import portraitAsset from "@/assets/christopher-portrait.jpg";
import presentingAsset from "@/assets/christopher-presenting.jpg";
import logoAsset from "../assets/images/logo.svg";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-foreground">
      {/* Sleek, controlled ambient background glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-primary/[0.03] blur-[150px]" />
        <div className="absolute top-[800px] left-0 h-[600px] w-[600px] rounded-full bg-accent/[0.02] blur-[150px]" />
      </div>

      <Nav />
      <Hero />
      <TrustBand />
      <Solutions />
      <Capabilities />
      <TrackRecord />
      <Credentials />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/90 border-b border-border/40 transition-all duration-300">
      <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 hover:opacity-90 transition">
          <img src={logoAsset} alt="MCD Cloud Infrastructure Logo" className="h-9 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
          <a href="#solutions" className="hover:text-primary transition-colors duration-200">Solutions</a>
          <a href="#capabilities" className="hover:text-primary transition-colors duration-200">Capabilities</a>
          <a href="#experience" className="hover:text-primary transition-colors duration-200">Track Record</a>
          <a href="#credentials" className="hover:text-primary transition-colors duration-200">Credentials</a>
        </nav>
        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden sm:inline-flex text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-2 px-3">
            Inquire
          </a>
          <BookingDialog
            trigger={
              <button 
                className="inline-flex items-center justify-center rounded bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm hover:bg-primary/95 hover:shadow transition-all duration-200 cursor-pointer"
              >
                Request Briefing
              </button>
            }
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-16 pb-24 lg:pt-24 lg:pb-36">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 rounded border border-border bg-card/85 px-3 py-1.5 text-xs font-bold text-primary uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Infrastructure Engineering & Operations
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-foreground">
            Multi-Cloud Engineering. <br />
            <span 
              className="bg-clip-text text-transparent"
              style={{ background: "linear-gradient(135deg, oklch(0.28 0.09 265) 0%, oklch(0.45 0.15 300) 100%)", WebkitBackgroundClip: "text" }}
            >
              Hardened for Enterprise.
            </span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
            MCD Cloud Infrastructure designs and deploys high-availability landing zones, automated CI/CD pipelines, and secure data-isolation environments. Led by Christopher Damian Munene, we bridge the gap between architectural complexity and strict compliance mandates.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a 
              href="#solutions" 
              className="inline-flex items-center rounded bg-primary px-7 py-4 text-sm font-bold text-primary-foreground shadow hover:bg-primary/95 hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200" 
            >
              Enterprise Solutions
            </a>
            <a 
              href="https://linkedin.com/in/christopher-d-munene-116680303" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center rounded border border-border bg-card px-7 py-4 text-sm font-bold hover:bg-secondary hover:border-primary/20 transition-all duration-200"
            >
              Verify Credentials <i className="fa-brands fa-linkedin ml-2 text-base text-primary"></i>
            </a>
          </div>
          
          <div className="pt-8 border-t border-border grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "12+", v: "Industry Certs" },
              { k: "2", v: "State Agencies" },
              { k: "OCI", v: "Vector Search Pro" },
            ].map((s) => (
              <div key={s.v} className="space-y-1">
                <div className="text-2xl font-bold tracking-tight text-foreground">{s.k}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 rounded-3xl blur-3xl opacity-10 pointer-events-none" style={{ background: "var(--gradient-hero)" }} />
          <div className="relative rounded border border-border bg-card shadow-md aspect-[4/5] overflow-hidden">
            <img 
              src={portraitAsset} 
              alt="Christopher Damian Munene" 
              className="h-full w-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground/80 border-b border-primary-foreground/30 pb-1 inline-block">Principal Consultant</span>
              <p className="text-white text-xl font-bold">Christopher D. Munene</p>
              <p className="text-white/70 text-xs flex items-center gap-1.5 font-medium">
                <i className="fa-solid fa-location-dot text-primary-foreground/75"></i> Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  const items = [
    { name: "Oracle Cloud Infrastructure", icon: "fa-cloud" },
    { name: "Microsoft Azure", icon: "fa-brands fa-microsoft" },
    { name: "IBM Cybersecurity", icon: "fa-solid fa-shield-halved" },
    { name: "AWS ML Services", icon: "fa-brands fa-aws" },
    { name: "Strathmore iLab", icon: "fa-solid fa-graduation-cap" },
    { name: "KCA University", icon: "fa-solid fa-university" }
  ];
  return (
    <div className="border-y border-border bg-card/50 py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        {items.map((i) => (
          <span key={i.name} className="flex items-center gap-2 hover:text-foreground transition-colors duration-200">
            <i className={`${i.icon} text-primary/80`}></i> {i.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Solutions() {
  const solutions = [
    {
      icon: "fa-network-wired",
      title: "Munene Cloud Infrastructure (MCI)",
      desc: "Enterprise-scale multi-cloud planning, secure resource landing zones, virtual networks, and cost-controlled OCI & Azure infrastructure configurations."
    },
    {
      icon: "fa-gears",
      title: "Munene Cloud Engine (MCE)",
      desc: "DevOps automation, high-availability deployments, and repeatable infrastructure defined with HashiCorp Terraform (IaC) and Python automation scripts."
    },
    {
      icon: "fa-shield-halved",
      title: "Munene Cloud Security (MCS) Labs",
      desc: "Governance, risk management, and compliance auditing. Conducting vulnerability scanning, infrastructure penetration testing, and digital forensics."
    },
    {
      icon: "fa-server",
      title: "MCM Sovereign Cloud",
      desc: "Zero-data-leakage architecture configurations tailored for critical infrastructure sectors requiring strict local data residency and sovereign controls."
    }
  ];

  return (
    <section id="solutions" className="relative py-24 lg:py-32" style={{ background: "var(--gradient-soft)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Service Modules</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Solutions Architecture Portfolio
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Consolidated operational frameworks designed to handle cloud migration planning, engineering automation, and cybersecurity auditing.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {solutions.map((s) => (
            <div 
              key={s.title} 
              className="group relative rounded border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/20"
            >
              <div className="h-12 w-12 rounded bg-primary/5 text-primary flex items-center justify-center text-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <i className={`fa-solid ${s.icon}`}></i>
              </div>
              
              <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">{s.title}</h3>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const list = [
    { name: "Vulnerability Management", icon: "fa-shield-virus" },
    { name: "Incident Response Operations", icon: "fa-triangle-exclamation" },
    { name: "Infrastructure Penetration Testing", icon: "fa-user-secret" },
    { name: "OCI & Azure Posture Hardening", icon: "fa-cloud" },
    { name: "Digital Systems Forensics", icon: "fa-magnifying-glass" },
    { name: "Automation (Python & SQL)", icon: "fa-code" },
    { name: "Terraform Infrastructure as Code", icon: "fa-server" },
    { name: "GRC Policy Compliance Auditing", icon: "fa-clipboard-check" }
  ];

  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
      <div className="rounded border border-border p-8 sm:p-12 lg:p-16 relative overflow-hidden bg-card/40">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Technical Core</span>
            <h3 className="text-3xl font-bold tracking-tight">Advanced Capabilities</h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Proven domain expertise in securing enterprise applications, configuring network routing, and implementing automated compliance checks.
            </p>
            <div>
              <a href="#contact" className="inline-flex items-center rounded bg-primary text-primary-foreground font-bold text-xs py-3.5 px-6 shadow hover:bg-primary/95 transition-all duration-200">
                Schedule Engineering Review
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-7 flex flex-wrap gap-3">
            {list.map((c) => (
              <div 
                key={c.name}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded border border-border bg-card shadow-sm hover:border-primary/30 transition-all duration-200 cursor-default group"
              >
                <i className={`fa-solid ${c.icon} text-primary`}></i>
                <span className="text-sm font-semibold text-foreground">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrackRecord() {
  const attachments = [
    {
      org: "Ministry of Foreign Affairs (Kenya)",
      role: "IT Support Attaché",
      period: "Jan 2026 — Mar 2026",
      desc: "Supported endpoint infrastructure security for diplomatic communications. Audited and standardized endpoint software installation checklists, verifying configuration compliance and mitigating unauthorized software execution across diplomatic terminals."
    },
    {
      org: "Kenya Power & Lighting Company (KPLC)",
      role: "IT Support Attaché",
      period: "Jan 2023 — Apr 2023",
      desc: "Provided network maintenance support for KPLC's central ICT operations. Evaluated network diagnostics, processed priority tickets, and isolated hardware bottlenecks before they impacted essential utility billing systems."
    }
  ];

  return (
    <section id="experience" className="relative py-24 lg:py-32" style={{ background: "var(--gradient-soft)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Case Studies</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Proven Operational Experience</h2>
          </div>
          <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
            Demonstrated engineering competency inside prominent state entities and through audited software systems defenses.
          </p>
        </div>

        {/* Featured Capstone */}
        <div className="mt-16 rounded border border-border bg-card p-8 lg:p-12 shadow-sm grid lg:grid-cols-12 gap-8 lg:gap-12 items-center hover:border-primary/20 transition-all duration-300">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center rounded border border-primary/20 bg-primary/5 text-primary px-3 py-1 text-xs font-bold uppercase tracking-wider">
              Audited Capstone Deployment
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Sovereign Secure Document Storage (SSDS)
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Architected a zero-data-leakage document transfer platform designed for organizations with strict local isolation requirements. Combines encryption, local container isolation, and automated audit trails to meet modern compliance parameters.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Risk & Compliance", desc: "Detailed activity tracking logs and isolated storage buckets." },
                { title: "CTO / Systems Lead", desc: "Terraform IaC script automation for repeatable deployments." },
                { title: "Content Managers", desc: "AI-driven formatting checks and markdown validation." },
                { title: "Operators & Users", desc: "Minimalist, secure upload pipeline with instant validations." }
              ].map((item) => (
                <div key={item.title} className="p-4 rounded border border-border bg-background/50 space-y-1">
                  <div className="text-sm font-bold text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              {["OCI Systems", "Sovereign Cloud", "GRC Verification", "IaC Terraform", "Audit Logging"].map((t) => (
                <span key={t} className="text-xs font-semibold px-3.5 py-1.5 rounded border border-border bg-background text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded border border-border aspect-[4/3] overflow-hidden shadow-sm">
              <img 
                src={presentingAsset} 
                alt="Christopher presenting the Secure Document Storage solution" 
                className="h-full w-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500" 
              />
            </div>
            <p className="text-xs text-muted-foreground text-center font-semibold uppercase tracking-wider">
              <i className="fa-solid fa-desktop mr-1 text-primary"></i> Presenting platform configurations to reviewers
            </p>
          </div>
        </div>

        {/* State Attachments */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {attachments.map((a) => (
            <div key={a.org} className="rounded border border-border bg-card p-8 shadow-sm space-y-4 hover:border-primary/20 transition-colors">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{a.period}</span>
                <h3 className="text-xl font-bold tracking-tight text-foreground">{a.role}</h3>
                <p className="text-sm font-semibold text-muted-foreground">{a.org}</p>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>

        {/* Small Project Cards */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="rounded border border-border bg-card p-8 shadow-sm space-y-4 hover:border-primary/20 transition-all">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Platform Engineering</span>
            <h4 className="text-lg font-bold text-foreground">LAMP Helpdesk with Generative AI Integrations</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Designed a ticketing helpdesk system using PHP and MySQL. Integrated generative endpoints to automatically generate configuration manuals from logs, raising developer productivity and isolating routing logic bugs during testing.
            </p>
            <div className="flex gap-2 flex-wrap">
              {["PHP", "MySQL", "Generative AI", "Markdown Manuals"].map((t) => (
                <span key={t} className="text-[10px] font-bold px-2.5 py-1 rounded bg-secondary text-secondary-foreground">{t}</span>
              ))}
            </div>
          </div>

          <div className="rounded border border-border bg-card p-8 shadow-sm space-y-4 hover:border-primary/20 transition-all">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Machine Learning Model Tuning</span>
            <h4 className="text-lg font-bold text-foreground">AWS DeepRacer Autonomous Simulations</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Trained reinforcement learning models using Python on AWS SageMaker. Developed steering and speed reward parameters to optimize autonomous vehicle simulations, analyzing policy gradients and log convergence.
            </p>
            <div className="flex gap-2 flex-wrap">
              {["Python", "SageMaker", "Reinforcement Learning"].map((t) => (
                <span key={t} className="text-[10px] font-bold px-2.5 py-1 rounded bg-secondary text-secondary-foreground">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  const groups = [
    {
      title: "Cloud & Artificial Intelligence",
      icon: "fa-cloud",
      items: [
        "Oracle AI Vector Search Certified Professional (2025)",
        "Oracle Cloud Infrastructure Foundations Associate (2025)",
        "Oracle Cloud Infrastructure AI Foundations Associate (2025)",
        "Microsoft Certified: Azure AI Fundamentals (AI-900)",
        "Introducing Generative AI with AWS — Udacity Professional"
      ],
    },
    {
      title: "Cybersecurity & Incident Response",
      icon: "fa-shield-halved",
      items: [
        "IBM SkillsBuild Cybersecurity Professional Certificate (2026)",
        "Incident Response and Systems Forensics (IBM 2026)",
        "Infrastructure Penetration Testing — Strathmore iLab (2024)",
        "Fortinet Network Security Associate (NSE 1 & 2)"
      ],
    },
    {
      title: "Academic & Governance",
      icon: "fa-graduation-cap",
      items: [
        "BSc Information Security & Forensics — KCA University (2026)",
        "Diploma in Business & Information Technology — KCA University",
        "Interim Project Management Level I & II — EBI Luxembourg",
        "Oracle Certified Associate: Database Administration"
      ],
    },
  ];

  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-10">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Verification Directory</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Verifiable Certifications & Badges</h2>
        </div>
        <a 
          href="https://credly.com/users/christopher-damian-munene" 
          target="_blank" 
          rel="noreferrer" 
          className="text-sm font-bold text-primary hover:text-primary-dark hover:underline flex items-center gap-1.5"
        >
          View Credly Profile <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
        </a>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {groups.map((g) => (
          <div key={g.title} className="rounded border border-border bg-card p-6 shadow-sm flex flex-col hover:border-primary/25 transition-colors">
            <div className="flex items-center gap-3 border-b border-border pb-4 mb-5">
              <div className="h-9 w-9 rounded bg-primary/5 text-primary flex items-center justify-center text-sm">
                <i className={`fa-solid ${g.icon}`}></i>
              </div>
              <h3 className="text-sm font-bold text-foreground">{g.title}</h3>
            </div>
            <ul className="space-y-4 flex-grow">
              {g.items.map((i) => (
                <li key={i} className="flex gap-3 text-xs text-muted-foreground leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 bg-primary" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-12 lg:py-24">
      <div className="relative overflow-hidden rounded border border-border p-10 sm:p-16 text-primary-foreground shadow-sm bg-card" style={{ background: "linear-gradient(135deg, oklch(0.22 0.08 265) 0%, oklch(0.28 0.09 265) 100%)" }}>
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: "var(--brand-lilac)" }} />
        
        <div className="relative max-w-3xl space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/80">Operational Intake</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl leading-[1.15] text-white">
            Secure your cloud transition.
          </h2>
          <p className="max-w-xl text-white/80 text-base leading-relaxed">
            Inquire about contracting frameworks for OCI/Azure engineering audits, compliance audits, or systems hardening advisory services.
          </p>
          
          <div className="pt-4 flex flex-wrap gap-4">
            <BookingDialog
              trigger={
                <button className="inline-flex items-center justify-center rounded bg-white text-primary font-bold text-sm px-8 py-4 shadow hover:bg-white/95 active:scale-[0.98] transition-all cursor-pointer">
                  Request Briefing Meeting
                </button>
              }
            />
            <a 
              href={CALENDAR_BOOKING_URL} 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center justify-center rounded border border-white/20 text-white font-semibold text-sm px-6 py-4 hover:bg-white/10 transition-all duration-200"
            >
              Open Calendar <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-xs text-white/70"></i>
            </a>
          </div>

          <div className="pt-8 border-t border-white/15 grid sm:grid-cols-3 gap-4">
            <a 
              href="mailto:cdaymian@gmail.com" 
              className="group p-4 rounded bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest opacity-80 block mb-1">Direct Inquiries</span>
              <span className="text-xs font-semibold group-hover:underline break-all">cdaymian@gmail.com</span>
            </a>
            
            <a 
              href="https://linkedin.com/in/christopher-d-munene-116680303" 
              target="_blank" 
              rel="noreferrer" 
              className="group p-4 rounded bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest opacity-80 block mb-1">Professional Directory</span>
              <span className="text-xs font-semibold group-hover:underline break-all">LinkedIn profile</span>
            </a>
            
            <div className="p-4 rounded bg-white/5 border border-white/10">
              <span className="text-[9px] font-bold uppercase tracking-widest opacity-80 block mb-1">Contact Office</span>
              <span className="text-xs font-semibold break-all">+254 768 698 896</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card/20 py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={logoAsset} alt="MCD Cloud Logo" className="h-7 w-auto opacity-70" />
          <div className="text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} MCD Cloud Infrastructure. All rights reserved.</p>
            <p className="mt-1 opacity-70">Transitioned from Munene Consult · Nairobi, Kenya.</p>
          </div>
        </div>
        <div className="text-xs text-muted-foreground font-semibold flex gap-4">
          <a href="#top" className="hover:text-primary transition-colors">Back to top</a>
          <span>·</span>
          <span>Sovereign by Design</span>
        </div>
      </div>
    </footer>
  );
}
