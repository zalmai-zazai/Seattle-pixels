import Link from "next/link";
import AppointmentForm from "@/components/account/AppointmentForm";
import PageMetaTags from "@/containers/PageMetaTags";
import Reveal from "@/components/ui/Reveal";
import { PHONE_DISPLAY, PHONE_HREF } from "@/utils/siteConfig";

const EMAIL = "pixelsseattle@gmail.com";
const SMS_HREF = "sms:+12066706888";

const QUICK_ACTIONS = [
  {
    icon: "call",
    title: "Call us",
    value: PHONE_DISPLAY,
    note: "Talk to the developer directly",
    href: PHONE_HREF,
    color: "from-blue-600 to-sky-500",
  },
  {
    icon: "sms",
    title: "Send a text",
    value: PHONE_DISPLAY,
    note: "Quick questions? Just text",
    href: SMS_HREF,
    color: "from-sky-500 to-cyan-400",
  },
  {
    icon: "mail",
    title: "Email us",
    value: EMAIL,
    note: "We reply within 24 hours",
    href: `mailto:${EMAIL}`,
    color: "from-indigo-600 to-blue-500",
  },
];

const NEXT_STEPS = [
  { icon: "event_available", title: "You pick a time", text: "Choose a time that works for you, any weekday from 9 AM to 5 PM." },
  { icon: "forum", title: "We talk (free)", text: "A short, friendly call about your business and what you need." },
  { icon: "request_quote", title: "You get a quote", text: "A clear price and plan. No pressure, no obligation." },
];

export default function Page() {
  return (
    <>
      <PageMetaTags
        title="Contact Us - Seattle Pixels Web Design"
        description={`Get in touch with Seattle Pixels for custom web design solutions. Call ${PHONE_DISPLAY} or book a free consultation today.`}
        url="/contact-us"
      />

      <div className="relative isolate overflow-hidden bg-base-100">
        {/* Background */}
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-base-200 to-base-100" aria-hidden="true" />
        <div className="hero-grid absolute inset-x-0 top-0 -z-10 h-[520px] opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-10 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-48 -z-10 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl animate-blob [animation-delay:4s]" aria-hidden="true" />

        {/* Header */}
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-10 text-center lg:pt-16">
          <div className="animate-enter inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-1.5 text-sm font-semibold text-success">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            We reply within 24 hours
          </div>
          <h1 className="animate-enter [animation-delay:100ms] mt-5 text-4xl font-extrabold leading-tight tracking-tight text-base-content sm:text-6xl">
            Let&apos;s talk about{" "}
            <span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">
              your website
            </span>
          </h1>
          <p className="animate-enter [animation-delay:200ms] mx-auto mt-4 max-w-xl text-lg text-base-content/70">
            Call, text, email or book a free consultation below. You&apos;ll always
            talk to the developer, never a bot.
          </p>
        </section>

        {/* Quick actions */}
        <section className="mx-auto max-w-6xl px-5">
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">
            {QUICK_ACTIONS.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <a
                  href={a.href}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl active:scale-[0.98] sm:flex-col sm:items-start sm:p-6"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${a.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                    <span className="material-symbols-outlined">{a.icon}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-base-content/60">{a.title}</span>
                    <span className="block truncate text-lg font-bold text-base-content group-hover:text-primary">
                      {a.value}
                    </span>
                    <span className="block text-sm text-base-content/60">{a.note}</span>
                  </span>
                  <svg className="h-5 w-5 shrink-0 text-base-content/30 transition-all group-hover:translate-x-1 group-hover:text-primary sm:hidden" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Form + what happens next */}
        <section id="book" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-5 py-14 lg:grid-cols-5 lg:gap-12 lg:py-20">
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl border border-base-300 bg-base-100 p-5 shadow-2xl shadow-primary/10 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">calendar_month</span>
                </span>
                <div>
                  <h2 className="text-2xl font-extrabold text-base-content">Book a free consultation</h2>
                  <p className="text-sm text-base-content/60">Takes less than a minute</p>
                </div>
              </div>

              <AppointmentForm />

              <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-base-content/60">
                <span className="flex items-center gap-1.5"><span className="text-success">✓</span> 100% free</span>
                <span className="flex items-center gap-1.5"><span className="text-success">✓</span> No obligation</span>
                <span className="flex items-center gap-1.5"><span className="text-success">✓</span> Custom quote</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-2">
            <Reveal delay={150}>
              <h3 className="text-xl font-extrabold text-base-content">What happens next?</h3>
            </Reveal>
            <ol className="relative mt-6 space-y-6 border-l-2 border-base-300 pl-6">
              {NEXT_STEPS.map((step, i) => (
                <Reveal as="li" key={step.title} delay={200 + i * 120} from="left" className="relative">
                  <span className="absolute -left-[42px] grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary to-sky-500 text-sm font-bold text-white shadow-md ring-4 ring-base-100">
                    {i + 1}
                  </span>
                  <h4 className="font-bold text-base-content">{step.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-base-content/70">{step.text}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={500} className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <div className="flex items-center gap-2 text-warning">★★★★★</div>
              <p className="mt-2 text-[15px] italic leading-relaxed text-base-content/80">
                &ldquo;It was a smooth and collaborative process, and I am very happy with the results.&rdquo;
              </p>
              <p className="mt-2 text-sm font-semibold text-base-content/70">Mushtak, car wash owner, Kent</p>
            </Reveal>

            <Reveal delay={600} className="mt-6 flex items-center gap-3 rounded-2xl bg-base-200/70 p-4 text-sm text-base-content/70">
              <span className="material-symbols-outlined text-primary">public</span>
              Based in Seattle, serving small businesses in all 50 states.
            </Reveal>
          </div>
        </section>

        {/* Bottom links */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-base-300 bg-base-200/60 p-6 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-lg font-bold text-base-content">Not ready to talk yet?</h3>
              <p className="text-base-content/70">See websites we&apos;ve built or read our FAQs.</p>
            </div>
            <div className="flex w-full gap-3 sm:w-auto">
              <Link href="/#work" className="btn btn-primary flex-1 rounded-xl sm:flex-none">Our Work</Link>
              <Link href="/faqs" className="btn btn-outline flex-1 rounded-xl sm:flex-none">FAQs</Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
