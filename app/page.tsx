import Image from "next/image";
import {
  ArrowRightIcon,
  PhoneIcon,
  PlayCircleIcon
} from "@heroicons/react/24/solid";
import {
  articles,
  awards,
  contactChannels,
  differentiators,
  faqs,
  impactHighlights,
  investmentPillars,
  partners,
  performanceMetrics,
  recognitions,
  quickLinks,
  services,
  testimonials
} from "@/lib/data";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NavLinks } from "@/components/NavLinks";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { MetricHighlight } from "@/components/MetricHighlight";
import { Badge } from "@/components/Badge";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function Home() {
  return (
    <main className="relative">
      <BackgroundEffects />
      <Header />
      <Hero />
      <Partners />
      <Performance />
      <Services />
      <Differentiators />
      <Impact />
      <Insights />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

function BackgroundEffects() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden"
    >
      <div className="mx-auto h-[600px] w-[1200px] rounded-full bg-gradient-to-b from-primary-500/20 via-primary-500/5 to-transparent blur-3xl" />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-6 z-50 mx-auto flex w-[min(1200px,93vw)] items-center justify-between rounded-full border border-white/10 bg-slate-900/60 px-6 py-4 backdrop-blur-xl">
      <Logo />
      <NavLinks />
      <div className="flex items-center gap-3">
        <Button href="#contact" variant="secondary" className="hidden sm:inline-flex">
          Book Strategy Call
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative mx-auto mt-24 w-[min(1200px,93vw)]">
      <div className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div>
          <Badge variant="success">Pioneering wealth and protection</Badge>
          <h1 className="mt-8 font-display text-5xl font-semibold leading-tight text-white md:text-6xl lg:text-[68px]">
            Orchestrated wealth, insurance, and legacy solutions for the modern
            Indian household.
          </h1>
          <p className="mt-6 text-lg text-slate-300/90">
            ApexFin Capital blends quantified investment intelligence with
            deeply human advisory. From mutual fund engineering to LIC and risk
            covers, we design resilient strategies that scale with your
            ambitions.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#contact">
              Start Your Wealth Blueprint
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Button>
            <Button
              href="#insights"
              variant="secondary"
              className="gap-2 px-5 text-sm font-medium"
            >
              <PlayCircleIcon className="h-5 w-5" />
              Watch Our 2024 Outlook
            </Button>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {performanceMetrics.slice(0, 3).map(({ label, sublabel, value }) => (
              <MetricHighlight
                key={label}
                label={label}
                sublabel={sublabel}
                value={value}
              />
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="glass relative overflow-hidden rounded-[32px] border border-white/10 p-8 shadow-2xl shadow-primary-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
                  SmartAlpha
                </p>
                <p className="mt-3 font-display text-4xl font-semibold text-white">
                  ₹1.8 Cr
                </p>
                <p className="mt-2 text-sm text-slate-300/80">
                  Projected corpus in 12 years for a 29-year-old CXO
                </p>
              </div>
              <Badge variant="default">Live portfolio</Badge>
            </div>
            <div className="mt-8 space-y-6">
              {impactHighlights.map(({ metric, description }) => (
                <div key={metric} className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary-500/20 px-4 py-3 font-display text-xl font-semibold text-primary-100 shadow-glow">
                    {metric}
                  </div>
                  <p className="text-sm text-slate-300/90">{description}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-3xl border border-white/10 bg-slate-900/40 p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300/80">
                  Dashboard Snapshot
                </p>
                <span className="text-xs text-slate-400">Real-time sync</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <DashboardTile label="Net Worth" value="↑ 12.8%" />
                <DashboardTile label="Risk Score" value="Low" />
                <DashboardTile label="Protection" value="₹4.2 Cr" />
              </div>
            </div>
          </div>
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary-500/20 blur-3xl" />
          <div className="absolute -bottom-16 right-6 h-44 w-44 rounded-full bg-accent-500/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

function DashboardTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 font-display text-xl font-semibold text-white">
        {value}
      </p>
    </div>
  );
}

function Partners() {
  return (
    <section className="mx-auto mt-28 w-[min(1200px,93vw)] rounded-3xl border border-white/10 bg-slate-900/40 p-10">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
        Trusted by regulatory bodies & industry leaders
      </p>
      <div className="mt-8 grid grid-cols-2 gap-6 text-center text-sm text-slate-300 sm:grid-cols-3 md:grid-cols-6">
        {partners.map((partner) => (
          <span
            key={partner}
            className="rounded-full border border-white/5 bg-slate-900/50 px-5 py-3"
          >
            {partner}
          </span>
        ))}
      </div>
    </section>
  );
}

function Performance() {
  return (
    <section
      id="performance"
      className="mx-auto mt-32 flex w-[min(1200px,93vw)] flex-col gap-12 lg:flex-row"
    >
      <div className="w-full lg:w-1/2">
        <SectionTitle
          eyebrow="Performance DNA"
          title="Consistent alpha with disciplined risk architecture."
          description="Our SmartAlpha framework fuses macro insights, factor tilts, and machine learning to deliver sustainable compounding."
        />
        <ul className="mt-8 space-y-6 text-slate-300/90">
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
            <div>
              <p className="font-semibold text-white">
                Proprietary risk-on/off signals
              </p>
              <p className="text-sm">
                Tactical overweight and hedging based on macro, earnings, and
                liquidity regimes.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
            <div>
              <p className="font-semibold text-white">
                Insurance-integrated planning
              </p>
              <p className="text-sm">
                Aligns LIC and term covers to portfolio drawdown risk, ensuring
                wealth transfer continuity.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
            <div>
              <p className="font-semibold text-white">
                Transparent governance layer
              </p>
              <p className="text-sm">
                Weekly risk dashboards, monthly performance war rooms, and
                annual family office reviews.
              </p>
            </div>
          </li>
        </ul>
        <div className="mt-10 flex gap-4">
          <Button href="#insights" variant="secondary">
            Download Strategy Playbook
          </Button>
          <Button href="#faq" variant="ghost">
            Explore FAQs
          </Button>
        </div>
        <div className="mt-12 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
          {recognitions.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-4 py-2"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-1/2">
        <div className="flex flex-col gap-6">
          {performanceMetrics.map((metric) => (
            <MetricHighlight key={metric.label} {...metric} />
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/40 p-8">
          <p className="font-display text-2xl font-semibold text-white">
            Governance Score: 9.7/10
          </p>
          <p className="mt-4 text-sm text-slate-300/80">
            Independently verified by the Global Wealth Oversight Council, 2024.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {awards.map(({ label, issuer, year }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-sm"
              >
                <p className="font-semibold text-white">{label}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-primary-200">
                  {issuer}
                </p>
                <span className="mt-3 inline-block text-xs text-slate-400">
                  {year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="mx-auto mt-32 w-[min(1200px,93vw)] rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-900/40 to-slate-900/20 p-12 shadow-2xl shadow-primary-500/20"
    >
      <SectionTitle
        eyebrow="Integrated Solutions"
        title="Comprehensive wealth, investment, and protection architecture."
        description="Strategic advisory across mutual funds, LIC, insurance, and family office governance — delivered through a single command center."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ name, description, icon: Icon, points }) => (
          <article
            key={name}
            className="group flex h-full flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-lg shadow-slate-950/50 transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:border-primary-400/50 hover:shadow-glow"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-primary-500/20 p-3 text-primary-100">
                <Icon className="h-6 w-6" />
              </div>
              <Badge variant="outline">Premium</Badge>
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-white">
              {name}
            </h3>
            <p className="mt-4 text-sm text-slate-300/90">{description}</p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200/80">
              {points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 h-1 w-5 rounded-full bg-accent-500" />
                  {point}
                </li>
              ))}
            </ul>
            <Button
              href="#contact"
              variant="secondary"
              className="mt-auto inline-flex w-fit gap-2"
            >
              Consult Advisor
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Differentiators() {
  return (
    <section
      id="insights"
      className="mx-auto mt-28 w-[min(1200px,93vw)] rounded-[32px] border border-white/10 bg-slate-900/50 p-10"
    >
      <SectionTitle
        eyebrow="Why ApexFin"
        title="Engineering resilience across every financial dimension."
        description="Global benchmarks meet tailored execution with a team of quant strategists, insurance specialists, and relationship architects."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {differentiators.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="rounded-3xl border border-white/10 bg-slate-950/70 p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/20 text-primary-100">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-white">
              {title}
            </h3>
            <p className="mt-4 text-sm text-slate-300/90">{description}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
            ApexFin Blueprint
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {investmentPillars.map(({ title, description }) => (
              <div key={title}>
                <p className="font-display text-xl font-semibold text-white">
                  {title}
                </p>
                <p className="mt-3 text-sm text-slate-300/80">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-3xl p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300/80">
            Quant Console
          </p>
          <div className="mt-6 space-y-5 text-sm text-slate-200/80">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
                Allocation Mix
              </p>
              <p className="mt-2 font-display text-2xl text-white">
                55% Equity / 25% Debt / 20% Alternates
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
                Drawdown Guard
              </p>
              <p className="mt-2 font-display text-2xl text-accent-100">
                <span className="text-white">↓</span> 6.5% VaR
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
                Coverage Adequacy
              </p>
              <p className="mt-2 font-display text-2xl text-white">
                124% Insured vs Need
              </p>
            </div>
          </div>
          <Button
            href="#contact"
            className="mt-8 w-full justify-center"
          >
            Unlock Your Blueprint
          </Button>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="mx-auto mt-32 w-[min(1200px,93vw)]">
      <div className="grid gap-10 rounded-[40px] border border-white/10 bg-gradient-to-br from-primary-500/10 via-slate-900/70 to-slate-950/80 p-12 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-6">
          <Badge variant="default">Client Impact</Badge>
          <h3 className="font-display text-4xl font-semibold text-white">
            A decade of compounding prosperity.
          </h3>
          <p className="text-sm text-slate-300/90">
            We codify every decision, from SIP strategies to annuity ladders,
            in a transparent wealth operating system that evolves with you.
          </p>
          <div className="grid gap-5">
            {impactHighlights.map(({ metric, description }) => (
              <div key={metric} className="flex items-start gap-4">
                <span className="rounded-2xl bg-white/10 px-4 py-2 font-display text-2xl font-semibold text-white">
                  {metric}
                </span>
                <p className="text-sm text-slate-200/80">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/50">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
              Advisory Desk
            </p>
            <p className="mt-3 font-display text-3xl font-semibold text-white">
              28
            </p>
            <p className="mt-2 text-sm text-slate-300/80">
              Certified Wealth Partners and Chartered Financial Analysts.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/50">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
              Advisors-to-Client Ratio
            </p>
            <p className="mt-3 font-display text-3xl font-semibold text-white">
              1:22
            </p>
            <p className="mt-2 text-sm text-slate-300/80">
              Enabling hyper-personalized wealth conversations.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/50 sm:col-span-2">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-200">
              Stories of Impact
            </p>
            <div className="mt-4 space-y-4">
              <ImpactStory
                title="Generational Wealth"
                description="Enabled a 3-generation business family to ringfence ₹120 Cr using LIC guaranteed solutions tied to an alternate investment plan."
              />
              <ImpactStory
                title="Healthcare Security"
                description="Mapped a doctor collective's retirement and health coverage through multi-insurer hybrid policies."
              />
            </div>
            <Button
              href="#contact"
              variant="secondary"
              className="mt-6 inline-flex w-fit"
            >
              Explore Impact Playbook
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImpactStory({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300/90">
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm text-slate-300/80">{description}</p>
    </div>
  );
}

function Insights() {
  return (
    <section className="mx-auto mt-32 w-[min(1200px,93vw)]">
      <SectionTitle
        eyebrow="Knowledge Hub"
        title="Actionable insights tailored for wealth creators."
        description="Join over 12,000 investors who receive ApexFin’s exclusive market intelligence and insurance playbooks."
      />
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
            Featured Briefings
          </p>
          <ul className="mt-6 space-y-6">
            {articles.map(({ title, readTime }) => (
              <li
                key={title}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 transition hover:border-primary-400/60 hover:shadow-glow"
              >
                <p className="font-display text-xl font-semibold text-white">
                  {title}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                  {readTime}
                </p>
              </li>
            ))}
          </ul>
          <Button href="#contact" variant="secondary" className="mt-8 inline-flex">
            Subscribe to ApexFin Intel
          </Button>
        </div>
        <div className="space-y-6">
          <Newsletter />
          <VideoSpotlight />
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <form className="glass rounded-[28px] p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
        Weekly Wealth Signal
      </p>
      <h3 className="mt-4 font-display text-2xl font-semibold text-white">
        Get curated strategies and LIC updates every Friday.
      </h3>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row">
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="h-12 flex-1 rounded-full border border-white/10 bg-slate-950/80 px-5 text-sm text-white outline-none focus:border-primary-400"
        />
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 text-sm font-semibold text-white shadow-glow transition hover:from-primary-400 hover:via-primary-300 hover:to-accent-400"
        >
          Join Now
        </button>
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Unsubscribe any time. We value privacy and never share your data.
      </p>
    </form>
  );
}

function VideoSpotlight() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70">
      <Image
        src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
        alt="Financial strategy session"
        width={800}
        height={600}
        className="h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 to-slate-950/20" />
      <div className="absolute inset-0 flex flex-col justify-between p-8">
        <div>
          <Badge variant="outline">Video Spotlight</Badge>
          <h3 className="mt-5 font-display text-3xl font-semibold text-white">
            Navigating Inflation with Hybrid Debt & Equity
          </h3>
        </div>
        <Button href="#contact" variant="secondary" className="w-fit">
          Request Access
        </Button>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto mt-32 w-[min(1200px,93vw)] rounded-[32px] border border-white/10 bg-slate-900/50 p-12"
    >
      <SectionTitle
        eyebrow="Client Stories"
        title="Wealth partners trusted by leaders across industries."
        description="High-impact individuals and families choose ApexFin for our discipline, transparency, and concierge experience."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map(({ name, quote, role }) => (
          <figure
            key={name}
            className="flex h-full flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-6"
          >
            <p className="text-sm text-slate-300/90">“{quote}”</p>
            <figcaption className="mt-auto pt-8">
              <p className="font-semibold text-white">{name}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto mt-32 w-[min(1200px,93vw)]">
      <SectionTitle
        eyebrow="FAQs"
        title="Clarity before commitment."
        description="We believe informed investors make better decisions. Here’s what we’re asked most often."
      />
      <FaqAccordion items={faqs} />
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto mt-32 w-[min(1200px,93vw)] rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950/90 via-slate-950/70 to-slate-900/50 p-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1.05fr,0.95fr]">
        <div>
          <SectionTitle
            eyebrow="Let’s Co-Create"
            title="Speak with an ApexFin strategist."
            description="Share your aspirations, and we’ll tailor a blueprint that integrates investments, insurance, and liquidity planning."
          />
          <div className="mt-8 space-y-5">
            {contactChannels.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-sm text-slate-300/80 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-semibold text-white">{label}</p>
                  <p className="mt-2 text-sm">{value}</p>
                </div>
                <Button
                  href="#contact"
                  variant="ghost"
                  className="mt-4 inline-flex gap-2 text-xs md:mt-0"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Connect
                </Button>
              </div>
            ))}
          </div>
        </div>
        <form className="glass rounded-[28px] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-200">
            Discovery Form
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Input label="Full Name" placeholder="Your name" required />
            <Input label="Email" placeholder="you@company.com" type="email" required />
            <Input label="Phone" placeholder="+91 98765 43210" />
            <Input label="City" placeholder="Mumbai, Bengaluru, ..." />
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Investment Goals
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your aspirations..."
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-sm text-white outline-none focus:border-primary-400"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:from-primary-400 hover:via-primary-300 hover:to-accent-400"
          >
            Submit & Schedule
            <ArrowRightIcon className="h-4 w-4" />
          </button>
          <p className="mt-4 text-xs text-slate-400">
            We respond within 12 business hours. SEBI registered RIA — License
            No. INA000009999.
          </p>
        </form>
      </div>
    </section>
  );
}

function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
      {label}
      <input
        {...props}
        className="mt-3 w-full rounded-full border border-white/10 bg-slate-950/80 px-5 py-3 text-sm text-white outline-none focus:border-primary-400"
      />
    </label>
  );
}

function Footer() {
  return (
    <footer className="mx-auto mt-32 w-[min(1200px,93vw)] pb-16">
      <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm space-y-4">
            <Logo />
            <p className="text-sm text-slate-300/90">
              ApexFin Capital is a modern wealth orchestrator offering mutual
              funds, LIC, and wealth protection strategies for ambitious
              families and professionals.
            </p>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>SEBI RIA</span>
              <span>AMFI 123456</span>
              <span>IRDAI 987654</span>
            </div>
          </div>
          <div className="grid gap-6 text-sm text-slate-300/80 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-white">Quick Links</p>
              <ul className="mt-4 space-y-2">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="transition hover:text-primary-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white">Compliance</p>
              <ul className="mt-4 space-y-2">
                <li>SEBI Registered Investment Advisor</li>
                <li>IRDAI Corporate Agent (Life & Health)</li>
                <li>Disclosure & Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4 text-sm text-slate-300/80">
            <p className="font-semibold text-white">Stay in sync</p>
            <p>Follow ApexFin insights and live strategy updates.</p>
            <div className="flex gap-3">
              <SocialLink href="https://linkedin.com" label="LinkedIn" />
              <SocialLink href="https://twitter.com" label="X" />
              <SocialLink href="https://youtube.com" label="YouTube" />
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} ApexFin Capital. All rights reserved. Past
          performance is not indicative of future returns. Mutual fund
          investments are subject to market risks, read all scheme-related
          documents carefully.
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-xs font-semibold text-white transition hover:border-primary-300 hover:text-primary-200"
    >
      {label}
    </Link>
  );
}
