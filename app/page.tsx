import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  CreditCard,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  CalendarCheck,
  Stethoscope,
  Baby,
  HeartPulse,
  Hospital,
  Activity,
  Users,
  Wind,
  UserCog,
  Droplets,
  Quote,
  CalendarDays,
} from "lucide-react";
import { BOOKING_URL } from "@/lib/site";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomepageCalculator from "@/components/HomepageCalculator";
import EmrLogoBar from "@/components/EmrLogoBar";

type Stat = { value: ReactNode; label: string };

const stats: Stat[] = [
  { value: "95%", label: "First-pass claim acceptance" },
  {
    value: (
      <span className="whitespace-nowrap">
        24–48
        <span className="ml-1 text-xl font-medium opacity-80">hr</span>
      </span>
    ),
    label: "Claim submission turnaround",
  },
  { value: "20%", label: "Average increase in collections" },
  {
    value: (
      <span className="whitespace-nowrap">
        18
        <span className="ml-1 text-xl font-medium opacity-80">yrs</span>
      </span>
    ),
    label: "Longest client relationship",
  },
  { value: "25+", label: "Practices served" },
  { value: "20+", label: "Years of experience" },
];

const services = [
  {
    icon: BarChart3,
    title: "Revenue Cycle Management",
    desc: "End-to-end RCM: eligibility, charge capture, claims, posting, AR follow-up, denials, and reporting.",
    slug: "revenue-cycle-management",
  },
  {
    icon: FileText,
    title: "Medical Coding",
    desc: "Certified coders. ICD-10, CPT, and HCPCS coding with compliance review to reduce denials.",
    slug: "medical-coding",
  },
  {
    icon: ClipboardCheck,
    title: "Credentialing & Enrollment",
    desc: "Payer enrollment, re-credentialing, CAQH maintenance, and Medicare/Medicaid applications.",
    slug: "credentialing",
  },
  {
    icon: CreditCard,
    title: "AR & Denial Management",
    desc: "Aggressive AR follow-up and denial recovery to convert unpaid claims into collected revenue.",
    slug: "ar-denial-management",
  },
  {
    icon: ShieldCheck,
    title: "Eligibility Verification",
    desc: "Real-time eligibility and benefits verification before the visit to eliminate denials at the source.",
    slug: "eligibility-verification",
  },
  {
    icon: CalendarCheck,
    title: "Patient Billing & Statements",
    desc: "Patient statements, collections, and courteous support that protects your patient relationships.",
    slug: "patient-billing",
  },
];

const specialties = [
  { icon: Stethoscope, name: "Internal Medicine", slug: "internal-medicine" },
  { icon: Baby, name: "Pediatrics", slug: "pediatrics" },
  { icon: HeartPulse, name: "Cardiology", slug: "cardiology" },
  { icon: Hospital, name: "Hospitalist", slug: "hospitalist" },
  { icon: Activity, name: "Rehabilitation", slug: "rehabilitation" },
  { icon: Users, name: "Senior Living", slug: "senior-living" },
  { icon: Wind, name: "Pulmonary", slug: "pulmonary" },
  { icon: UserCog, name: "Geriatrics", slug: "geriatrics" },
  { icon: Droplets, name: "Nephrology", slug: "nephrology" },
];

const SHOW_TESTIMONIALS = true;

const testimonials = [
  {
    quote:
      "MD Billing has handled my billing since the day I opened my practice — going on 18 years now. When you trust the same team with your revenue for almost two decades, that says it all. They know pulmonary and sleep coding inside out, my claims go out clean, and I've genuinely never had to worry about the money side of my practice. I built the practice; they made sure I got paid for it.",
    name: "Dr. Rajesh Rethnam",
    role: "Pulmonary, Obesity & Sleep Medicine · Houston, TX",
  },
  {
    quote:
      "MD Billing has handled billing for me and my nurse practitioner across all of our rehab facilities for the past 4 years. Facility-based billing has a lot of moving parts, and they stay on top of every one of them. Claims go out clean, nothing gets lost between locations, and I can focus on patient care instead of chasing payments. They've earned my trust, and they keep earning it.",
    name: "Travis W. Hird",
    role: "Physical Medicine / Rehab · Shenandoah, TX",
  },
  {
    quote:
      "For 15 years, MD Billing has handled everything — my clinic, my hospital work, and my nursing home visits. Managing billing across three different settings is complicated, and they make it look effortless. Nothing slips through the cracks, my claims go out clean, and I've never had to think twice about who's handling my revenue. That kind of trust is earned, and they've earned it every single year.",
    name: "Dr. Balbir Chahal",
    role: "Internal Medicine · Tomball, TX",
  },
  {
    quote:
      "What sets MD Billing apart is that they actually took the time to learn the details of my pulmonary hospital procedures — the complex ones most billers gloss over or get wrong. Over the past 4 years we've built a real partnership; they ask the right questions, capture every procedure accurately, and it shows in how clean my claims go out. They don't just process billing, they understand my specialty.",
    name: "Dr. Amit Annaminni",
    role: "Respiratory Center of North Houston · Houston, TX",
  },
  {
    quote:
      "I came to MD Billing after a bad experience with a previous biller I couldn't trust with my money. Sixteen years later, they've never once given me a reason to worry — every dollar is accounted for, the reporting is transparent, and I finally sleep at night knowing my revenue is in honest hands.",
    name: "Dr. Lipsen",
    role: "Liver, Kidney & Internal Medicine · Houston, TX",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-800 to-navy-700 text-white">
        <div className="container-xl grid gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90">
              Medical Billing · Houston, TX
            </p>
            <h1 className="mt-5 text-4xl leading-tight md:text-5xl lg:text-6xl">
              Stop leaving revenue on the table.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-navy-100">
              Independent practices trust MD Billing Experts to run their
              revenue cycle end-to-end — so their team can focus on patients,
              not paperwork. 95% first-pass acceptance. 20% average lift in
              collections. Twenty years of experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/revenue-leakage-analysis" className="btn-primary">
                Get My Free Revenue Leakage Analysis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a href="#contact" className="btn-secondary !bg-white !text-navy-800">
                Talk to Us
              </a>
            </div>
            <p className="mt-4 text-xs text-navy-200">
              No obligation. 1-page report delivered within 3 business days.
            </p>
          </div>
          <div className="hidden lg:block lg:self-center">
            {/* Decorative stats card */}
            <div className="grid grid-cols-2 gap-4">
              {stats.slice(0, 4).map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <div className="text-3xl font-semibold text-white">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-navy-100">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF — placed directly under the hero because tenure is the
          single most persuasive thing on this page, and the full testimonial
          carousel sits ~9 screens down on mobile. */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-xl py-8">
          <figure className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center md:flex-row md:text-left">
            <Quote className="h-8 w-8 shrink-0 text-crimson" aria-hidden />
            <div>
              <blockquote className="text-lg leading-snug text-navy-800">
                &ldquo;MD Billing has handled my billing since the day I opened
                my practice — going on 18 years now. I&rsquo;ve genuinely never
                had to worry about the money side of my practice.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm text-navy-500">
                <span className="font-semibold text-navy-700">
                  Dr. Rajesh Rethnam
                </span>{" "}
                · Pulmonary, Obesity &amp; Sleep Medicine · Houston, TX
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-navy-100 bg-navy-50">
        <div className="container-xl grid grid-cols-2 gap-6 py-10 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-semibold text-navy-800">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PUBLIC LEAKAGE CALCULATOR */}
      <HomepageCalculator />

      {/* EMR / PM INTEGRATION LOGO BAR */}
      <EmrLogoBar />

      {/* SERVICES */}
      <section id="services" className="py-20">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-crimson">
              What we do
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy-800">
              Full revenue cycle, handled.
            </h2>
            <p className="mt-4 text-navy-600">
              We plug into your EMR/PM and take ownership of every step from
              eligibility check to final payment — including the work most
              billers skip.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.title}
                href={`/services/${s.slug}`}
                className="group rounded-xl border border-navy-100 bg-white p-6 transition hover:border-navy-300 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-crimson/10 text-crimson">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg text-navy-800">{s.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-crimson">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-900"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section id="specialties" className="bg-navy-50 py-20">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-crimson">
              Specialties we serve
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy-800">
              Deep experience across the specialties you see every day.
            </h2>
            <p className="mt-4 text-navy-600">
              Every specialty has its own coding, modifier, and payer quirks.
              We've spent twenty years learning them so your claims don't bounce.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {specialties.map((sp) => (
              <Link
                key={sp.name}
                href={`/specialties/${sp.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-navy-100 bg-white p-5 transition hover:border-navy-300 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-800 text-white">
                  <sp.icon className="h-5 w-5" />
                </div>
                <span className="font-medium text-navy-800 group-hover:text-navy-900">
                  {sp.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/specialties"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-900"
            >
              View all specialties
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20">
        <div className="container-xl grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-crimson">
              Who we are
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy-800">
              Twenty years of Texas practices trusting us with their revenue.
            </h2>
            {/* Lead paragraph — written for AI search engines (ChatGPT,
                Claude, Perplexity, Gemini) to extract verbatim. Crisp,
                factual, definitive sentences that answer "who is this
                company" in one block. */}
            <p className="mt-4 text-navy-700">
              MD Billing Experts is a Houston, Texas medical billing and
              revenue cycle management company serving independent physician
              practices across Texas. Founded over 20 years ago, the company
              works with 25+ practices statewide and delivers 95% first-pass
              claim acceptance, 24–48 hour claim turnaround, and an average of
              32 days in AR.
            </p>
            <p className="mt-4 text-navy-600">
              We were founded on a simple idea: independent practices deserve
              a billing partner that treats their revenue like its own. We
              combine modern technology, AAPC-certified coders, and the kind
              of hands-on attention national billing companies can't match.
            </p>
            <p className="mt-4 text-navy-600">
              We're eClinicalWorks Certified, HIPAA-compliant, and follow all
              CMS LCDs (Texas Novitas), Medicare Advantage rules, and Texas
              Medicaid (TMHP) policies.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-navy-100 bg-white p-6">
              <div className="text-3xl font-semibold text-navy-800">20+</div>
              <div className="mt-1 text-sm text-navy-600">Years in Texas</div>
            </div>
            <div className="rounded-xl border border-navy-100 bg-white p-6">
              <div className="text-3xl font-semibold text-navy-800">25+</div>
              <div className="mt-1 text-sm text-navy-600">Practices served</div>
            </div>
            <div className="rounded-xl border border-navy-100 bg-white p-6">
              <div className="text-3xl font-semibold text-navy-800">95%</div>
              <div className="mt-1 text-sm text-navy-600">First-pass rate</div>
            </div>
            <div className="rounded-xl border border-navy-100 bg-white p-6">
              <div className="text-3xl font-semibold text-navy-800">100%</div>
              <div className="mt-1 text-sm text-navy-600">HIPAA-compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {SHOW_TESTIMONIALS && (
        <section className="bg-navy-800 py-20 text-white">
          <div className="container-xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-crimson">
                What our clients say
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl">
                Trusted by independent physicians across Texas.
              </h2>
            </div>
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* BIG CTA */}
      <section className="py-20">
        <div className="container-xl">
          <div className="rounded-2xl bg-crimson px-6 py-14 text-center text-white md:px-14">
            <h2 className="text-3xl md:text-4xl">
              Want to know how much revenue you're leaving behind?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/90">
              Send us a few details about your practice. Within three business
              days we'll return a one-page report with three specific revenue
              leaks we see — and what they're costing you.
            </p>
            <div className="mt-8">
              <Link
                href="/revenue-leakage-analysis"
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-crimson transition hover:bg-navy-50"
              >
                Start My Free Analysis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-navy-50 py-20">
        <div className="container-xl grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-crimson">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy-800">
              Talk to a real person today.
            </h2>
            <p className="mt-4 text-navy-600">
              Call, email, or send us a note. We respond to every inquiry within
              one business day.
            </p>
            <dl className="mt-8 space-y-4 text-navy-800">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wide text-navy-500">
                  Book a call
                </dt>
                <dd className="mt-1 text-lg">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-crimson hover:underline"
                  >
                    <CalendarDays className="h-4 w-4" aria-hidden />
                    Pick a 30-minute slot
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wide text-navy-500">
                  Phone
                </dt>
                <dd className="mt-1 text-lg">
                  <a href="tel:+18326606657" className="hover:text-crimson">
                    (832) 660-6657
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wide text-navy-500">
                  Email
                </dt>
                <dd className="mt-1 text-lg">
                  <a
                    href="mailto:contact@mdbillinghouston.com"
                    className="hover:text-crimson"
                  >
                    contact@mdbillinghouston.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wide text-navy-500">
                  Location
                </dt>
                <dd className="mt-1 text-lg">Houston, Texas</dd>
              </div>
            </dl>
          </div>

          <form
            name="homepage-contact"
            action={process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT}
            method="POST"
            className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-navy-800">
                  Your name
                </span>
                <input
                  required
                  name="name"
                  type="text"
                  className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 focus:border-navy-800 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-navy-800">
                  Practice name
                </span>
                <input
                  name="practice"
                  type="text"
                  className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 focus:border-navy-800 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-navy-800">Email</span>
                <input
                  required
                  name="email"
                  type="email"
                  className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 focus:border-navy-800 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-navy-800">Phone</span>
                <input
                  name="phone"
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 focus:border-navy-800 focus:outline-none"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="text-sm font-medium text-navy-800">Message</span>
              <textarea
                name="message"
                rows={4}
                className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 focus:border-navy-800 focus:outline-none"
              />
            </label>
            <button type="submit" className="btn-primary mt-5 w-full md:w-auto">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}
