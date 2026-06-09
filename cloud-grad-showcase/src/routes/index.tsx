import { createFileRoute } from "@tanstack/react-router";
import portraitAsset from "@/assets/christopher-portrait.jpg.asset.json";
import presentingAsset from "@/assets/christopher-presenting.jpg.asset.json";
import { BookingDialog, CALENDAR_BOOKING_URL } from "@/components/booking-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Christopher D. Munene — Cloud Security Engineer" },
      { name: "description", content: "Graduate cloud & information security engineer. Oracle-certified, IBM SkillsBuild verified. Building secure, sovereign cloud solutions from Nairobi." },
      { property: "og:title", content: "Christopher D. Munene — Cloud Security Engineer" },
      { property: "og:description", content: "Graduate cloud & information security engineer. Oracle-certified, IBM SkillsBuild verified. Building secure, sovereign cloud solutions from Nairobi." },
      { property: "og:type", content: "profile" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight">
          <span className="text-foreground">Christopher</span>
          <span className="text-muted-foreground"> · Munene</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition">About</a>
          <a href="#projects" className="hover:text-foreground transition">Projects</a>
          <a href="#certifications" className="hover:text-foreground transition">Certifications</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </nav>
        <BookingDialog
          trigger={
            <button className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90" style={{ background: "var(--gradient-hero)" }}>
              Hire me
            </button>
          }
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, var(--brand-lilac) 0, transparent 40%), radial-gradient(circle at 80% 60%, var(--brand-deep) 0, transparent 45%)" }} />
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Graduating July 2026 · Open to cloud security roles
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02]">
            Building <span className="italic" style={{ background: "var(--gradient-hero)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>secure cloud</span> solutions for a sovereign internet.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            I'm Christopher Damian Munene — a final-year BSc Information Security & Forensics graduate with 12+ industry certifications from Oracle, IBM and Microsoft. I design cloud architectures where data sovereignty, auditability and resilience aren't afterthoughts.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center rounded-full px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-elegant)] transition hover:translate-y-[-1px]" style={{ background: "var(--gradient-hero)" }}>
              See my work
            </a>
            <a href="https://linkedin.com/in/christopher-d-munene-116680303" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-secondary transition">
              LinkedIn →
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "12+", v: "Certifications" },
              { k: "2", v: "Government attachments" },
              { k: "OCI", v: "AI Vector Search Pro" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="text-2xl font-semibold tracking-tight">{s.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-6 rounded-3xl blur-3xl opacity-40" style={{ background: "var(--gradient-hero)" }} />
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-elegant)] aspect-[4/5]">
            <img src={portraitAsset.url} alt="Christopher Damian Munene" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent">
              <p className="text-xs uppercase tracking-widest text-white/80">Nairobi, Kenya</p>
              <p className="text-white font-medium">Cloud Security · Forensics · GRC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Oracle Cloud Infrastructure", "Microsoft Azure", "AWS SageMaker", "IBM SkillsBuild", "Strathmore iLabAfrica", "European Business Institute", "KCA University"];
  return (
    <div className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {items.map((i) => <span key={i}>{i}</span>)}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.25em] text-accent-foreground/70">About</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight">A graduate engineer who thinks like an auditor.</h2>
        </div>
        <div className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>I'm finishing my BSc in Information Security & Forensics at KCA University (July 2026), backed by a Diploma in Business & IT and over a dozen verified certifications across <strong className="text-foreground">Oracle Cloud Infrastructure</strong>, <strong className="text-foreground">Azure AI</strong> and <strong className="text-foreground">IBM cybersecurity</strong>.</p>
          <p>I've spent attachments inside two of Kenya's most security-sensitive institutions — the <strong className="text-foreground">Ministry of Foreign Affairs</strong> and <strong className="text-foreground">Kenya Power (KPLC)</strong> — hardening workstation deployments, securing diplomatic channels and keeping critical-utility infrastructure online.</p>
          <p>My focus now: helping organisations move to cloud without giving up <em>data sovereignty</em>, <em>verifiable audit trails</em> or <em>operational resilience</em>.</p>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative py-24" style={{ background: "var(--gradient-soft)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent-foreground/70">Selected work</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">Projects shipped, presented, defended.</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">Real systems I've architected, built and pitched to technical and executive stakeholders.</p>
        </div>

        <article className="mt-12 grid lg:grid-cols-12 gap-8 rounded-3xl border border-border bg-card p-6 lg:p-10 shadow-[var(--shadow-elegant)]">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Featured · Capstone</span>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">Secure Document Storage — Sovereign by Design</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              An end-to-end secure document platform built for organisations that cannot afford data leakage. Designed around local data isolation, verifiable audit trails, predictable infrastructure scaling and a frictionless drag-and-drop experience for non-technical users.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
              {[
                ["Executives & Compliance Directors", "Local data isolation, zero leakage, verifiable audit trails."],
                ["Technical Experts (CTOs)", "Predictable infrastructure scaling, auditable architecture."],
                ["Education & Content Mgmt", "Streamlined formatting workflows for admins & educators."],
                ["Individual Users", "Frictionless, fast, drag-and-drop experience."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-xl border border-border bg-background p-4">
                  <p className="font-medium text-foreground">{t}</p>
                  <p className="mt-1 text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Cloud Security", "OCI", "GRC", "Zero-leakage", "Audit trails"].map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1 text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden border border-border aspect-[4/3]">
              <img src={presentingAsset.url} alt="Christopher presenting the Secure Document Storage solution" className="h-full w-full object-cover" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Pitching the solution to a stakeholder audience, Nairobi 2026.</p>
          </div>
        </article>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="Helpdesk System — LAMP + Generative AI"
            role="Project Lead · Full-stack"
            body="Built a full-stack helpdesk on Linux, Apache, MySQL and PHP. Integrated generative AI to translate backend logic into readable Markdown documentation — raising non-technical literacy and surfacing major logic gaps during testing."
            tags={["PHP", "MySQL", "Gen AI", "Docs-as-code"]}
          />
          <ProjectCard
            title="AWS DeepRacer — Reinforcement Learning"
            role="Developer"
            body="Trained reinforcement learning models in Python on AWS SageMaker for autonomous racing simulations, tuning reward functions and evaluating policy convergence."
            tags={["Python", "SageMaker", "RL"]}
          />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, role, body, tags }: { title: string; role: string; body: string; tags: string[] }) {
  return (
    <article className="group rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{role}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        {tags.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-muted-foreground">{t}</span>)}
      </div>
    </article>
  );
}

function Experience() {
  const roles = [
    {
      org: "Ministry of Foreign Affairs",
      role: "IT Support Attaché",
      period: "Jan 2026 — Mar 2026 · Nairobi",
      points: [
        "Secured sensitive communication channels for diplomatic staff and international missions.",
        "Standardised security configuration checklists for all workstation deployments, ensuring Ministry compliance.",
        "Reduced technical downtime for diplomatic correspondence through rapid-response troubleshooting.",
      ],
    },
    {
      org: "Kenya Power and Lighting Company (KPLC)",
      role: "IT Support Attaché",
      period: "Jan 2023 — Apr 2023 · Nairobi",
      points: [
        "Core member of the IT support team for a national utility's ICT infrastructure.",
        "Resolved technical tickets weekly in a rapid-response environment.",
        "Identified hardware bottlenecks before they impacted essential-service departments.",
      ],
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-xs uppercase tracking-[0.25em] text-accent-foreground/70">Experience</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight">Where I've operated.</h2>
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        {roles.map((r) => (
          <div key={r.org} className="rounded-2xl border border-border bg-card p-7">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{r.period}</p>
            <h3 className="mt-2 text-xl font-semibold">{r.role}</h3>
            <p className="text-sm text-muted-foreground">{r.org}</p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {r.points.map((p) => (
                <li key={p} className="flex gap-3"><span className="mt-2 h-1 w-1 rounded-full bg-accent flex-shrink-0" />{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  const groups = [
    {
      title: "Cloud & AI",
      items: [
        "Oracle AI Vector Search Certified Professional (2025)",
        "Oracle Cloud Infrastructure 2025 Foundations Associate",
        "Oracle Cloud Infrastructure 2025 AI Foundations",
        "Microsoft Certified: Azure AI Fundamentals (AI-900)",
        "Introducing Generative AI with AWS — Udacity",
      ],
    },
    {
      title: "Cybersecurity & Operations",
      items: [
        "IBM SkillsBuild Cybersecurity Certificate (2026)",
        "Incident Response and Systems Forensics (2026)",
        "Penetration Testing — Strathmore iLabAfrica (2024)",
      ],
    },
    {
      title: "Professional",
      items: [
        "Interim Project Management I & II — EBI Luxembourg",
        "Diploma in Business & IT (Credit) — KCA University",
        "BSc Information Security & Forensics — KCA (2026)",
      ],
    },
  ];
  return (
    <section id="certifications" className="relative py-24" style={{ background: "var(--gradient-soft)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent-foreground/70">Verified credentials</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">Twelve+ certifications. All verifiable.</h2>
          </div>
          <a href="https://credly.com/users/christopher-damian-munene" target="_blank" rel="noreferrer" className="text-sm underline underline-offset-4 hover:text-foreground text-muted-foreground">View on Credly →</a>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{g.title}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {g.items.map((i) => <li key={i} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: "var(--gradient-hero)" }} />{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-primary-foreground" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl opacity-30" style={{ background: "var(--brand-lilac)" }} />
        <p className="text-xs uppercase tracking-[0.25em] opacity-70">Get in touch</p>
        <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl">Have a cloud security problem worth solving?</h2>
        <p className="mt-5 max-w-xl opacity-80">I'm available for graduate cloud security, GRC and IT operations roles, plus freelance audits and architecture reviews.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookingDialog
            trigger={
              <button className="inline-flex items-center rounded-full bg-white text-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition">
                Book a meeting
              </button>
            }
          />
          <a href={CALENDAR_BOOKING_URL} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-medium hover:bg-white/10 transition">
            Open calendar →
          </a>
        </div>
        <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-2xl">
          <ContactCard label="Email" value="cdaymian@gmail.com" href="mailto:cdaymian@gmail.com" />
          <ContactCard label="Phone" value="+254 768 698 896" href="tel:+254768698896" />
          <ContactCard label="LinkedIn" value="christopher-d-munene" href="https://linkedin.com/in/christopher-d-munene-116680303" />
        </div>
      </div>
    </section>
  );
}

function ContactCard({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-2xl bg-white/10 backdrop-blur p-4 border border-white/15 hover:bg-white/15 transition">
      <p className="text-[10px] uppercase tracking-widest opacity-70">{label}</p>
      <p className="mt-1 text-sm font-medium break-all">{value}</p>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Christopher Damian Munene. Nairobi, Kenya.</p>
        <p>Designed & built by Christopher.</p>
      </div>
    </footer>
  );
}
