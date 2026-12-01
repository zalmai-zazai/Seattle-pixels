import Reveal from "@/components/ui/Reveal";

const BENEFITS = [
  {
    icon: "smartphone",
    title: "Made for phones",
    text: "Most of your customers find you on their phone. Your site will look great and work smoothly on every screen.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: "bolt",
    title: "Super fast",
    text: "Hand-written code, no bloated templates. Fast pages keep visitors around and rank better on Google.",
    color: "from-orange-500 to-amber-400",
  },
  {
    icon: "travel_explore",
    title: "Found on Google",
    text: "SEO basics built in from day one so local customers can actually find you.",
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: "support_agent",
    title: "Talk to a real person",
    text: "Call or text the developer directly. No bots, no ticket queues.",
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    icon: "brush",
    title: "100% custom design",
    text: "Designed around your brand and your customers, not a copy-paste template.",
    color: "from-pink-500 to-rose-400",
  },
  {
    icon: "verified",
    title: "Satisfaction guarantee",
    text: "Not happy with the design? You get a full refund. No questions asked.",
    color: "from-sky-500 to-indigo-400",
  },
];

function handleSpotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function WhatWeDo() {
  return (
    <section className="relative bg-base-200/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Why Seattle Pixels</span>
          <h2 className="section-title">Everything your business needs online</h2>
          <p className="mt-4 text-lg text-base-content/70">
            We build custom websites for small businesses across the U.S., and
            we stay with you after launch.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 120} from="zoom">
              <div
                onMouseMove={handleSpotlight}
                className="spotlight-card group relative h-full overflow-hidden rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
              >
                <div className="flex items-start gap-4 sm:block">
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${b.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                  >
                    <span className="material-symbols-outlined">{b.icon}</span>
                  </div>
                  <div className="sm:mt-5">
                    <h3 className="text-lg font-bold text-base-content">{b.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-base-content/70">{b.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;
