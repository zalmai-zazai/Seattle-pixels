import Link from "next/link";
import Reveal, { useInView } from "@/components/ui/Reveal";

const STEPS = [
  {
    icon: "chat",
    title: "Tell us about your business",
    text: "A quick call or message. We learn what you do, who your customers are and what you need.",
  },
  {
    icon: "palette",
    title: "We design & build it",
    text: "You get a custom design to review. We make changes until you love it, then build it.",
  },
  {
    icon: "rocket_launch",
    title: "Go live & grow",
    text: "We launch your site, set up Google, and keep it fast, safe and updated for you.",
  },
];

export default function HowItWorks() {
  const [lineRef, lineIn] = useInView({ threshold: 0.3 });

  return (
    <section id="how-it-works" className="relative bg-base-100 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">How it works</span>
          <h2 className="section-title">Your new website in 3 simple steps</h2>
          <p className="mt-4 text-lg text-base-content/70">
            No tech talk, no headaches. We handle everything from start to finish.
          </p>
        </Reveal>

        <div ref={lineRef} className="relative mt-14">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <div className="absolute left-7 top-2 bottom-2 w-0.5 bg-base-300 md:left-[16.66%] md:right-[16.66%] md:top-7 md:bottom-auto md:h-0.5 md:w-auto" aria-hidden="true">
            <div
              className={`h-full w-full origin-top bg-gradient-to-b from-primary to-accent transition-transform duration-[1400ms] ease-out md:origin-left md:bg-gradient-to-r ${
                lineIn ? "scale-100" : "scale-y-0 md:scale-y-100 md:scale-x-0"
              }`}
            />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 180} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/30">
                  <span className="material-symbols-outlined text-[28px]">{step.icon}</span>
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border-2 border-base-100 bg-orange-500 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-base-content">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/70">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={300} className="mt-12 text-center">
          <Link href="/contact-us" className="btn btn-primary btn-lg rounded-2xl px-8 shadow-lg shadow-primary/30 shine active:scale-95">
            Start step 1. It&apos;s free
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
