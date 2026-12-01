import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CountUp from "@/components/ui/CountUp";

const ROTATING_WORDS = ["customers", "phone calls", "bookings", "5-star reviews"];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATING_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-grid align-bottom">
      {ROTATING_WORDS.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== index}
          className={`col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-primary via-accent to-orange-500 bg-clip-text text-transparent transition-all duration-500 ease-out ${
            i === index ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-sm"
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

const STATS = [
  { end: 50, suffix: "+", label: "Websites built" },
  { end: 100, suffix: "%", label: "Custom code" },
  { end: 24, suffix: "/7", label: "Support" },
];

const Banner = () => {
  return (
    <section className="relative isolate overflow-hidden -mt-20 pt-20">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base-200 via-base-100 to-base-100" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl animate-blob" aria-hidden="true" />
      <div className="absolute top-1/3 -left-28 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:3s]" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-60 w-60 rounded-full bg-orange-400/20 blur-3xl animate-blob [animation-delay:6s]" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-2 lg:gap-8 lg:pb-28 lg:pt-20">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <div className="animate-enter inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            Now taking new projects
          </div>

          <h1 className="animate-enter [animation-delay:100ms] mt-5 text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-base-content sm:text-6xl">
            Websites that bring you more <RotatingWord />
          </h1>

          <p className="animate-enter [animation-delay:200ms] mx-auto mt-5 max-w-xl text-lg leading-relaxed text-base-content/75 lg:mx-0">
            We design, build and look after your website, so you can focus on
            running your business. Custom-coded, fast and made for phones.
          </p>

          <div className="animate-enter [animation-delay:300ms] mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/contact-us"
              className="btn btn-primary btn-lg group rounded-2xl px-8 text-base font-bold shadow-xl shadow-primary/30 shine active:scale-95"
            >
              Get a Free Quote
              <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <a
              href="#work"
              className="btn btn-lg btn-ghost rounded-2xl border border-base-300 bg-base-100/60 px-8 text-base font-semibold backdrop-blur active:scale-95"
            >
              See Our Work
            </a>
          </div>

          {/* Social proof */}
          <div className="animate-enter [animation-delay:400ms] mt-6 flex items-center justify-center gap-3 text-sm text-base-content/70 lg:justify-start">
            <div className="flex -space-x-2">
              {["bg-primary", "bg-accent", "bg-orange-500"].map((c, i) => (
                <span key={c} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-base-100 text-xs font-bold text-white ${c}`}>
                  {["M", "M", "L"][i]}
                </span>
              ))}
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-base-100 bg-base-300 text-[10px] font-bold text-base-content">
                50+
              </span>
            </div>
            <div className="text-left">
              <div className="text-warning tracking-wider">★★★★★</div>
              <div>Loved by 50+ small businesses</div>
            </div>
          </div>
        </div>

        {/* Visual: our real work in a laptop + phone mockup */}
        <div className="animate-enter [animation-delay:250ms] relative mx-auto w-full max-w-lg">
          <div className="animate-float-slow relative">
            {/* Browser window */}
            <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-2xl shadow-primary/20">
              <div className="flex items-center gap-1.5 border-b border-base-300 bg-base-200 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-2 flex-1 truncate rounded-md bg-base-100 px-2 py-0.5 text-[10px] text-base-content/50">
                  yourbusiness.com
                </span>
              </div>
              <Image
                src="/plumbing.png"
                alt="Plumbing company website built by Seattle Pixels"
                width={1213}
                height={1231}
                priority
                sizes="(max-width: 1024px) 90vw, 512px"
                className="aspect-[16/11] w-full object-cover object-top"
              />
            </div>

            {/* Phone */}
            <div className="absolute -bottom-8 -right-2 w-[34%] sm:-right-6">
              <div className="rounded-[1.6rem] border-[5px] border-neutral bg-neutral p-0.5 shadow-2xl">
                <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-base-content/30" />
                <Image
                  src="/barbershop.png"
                  alt="Barber shop website on a phone"
                  width={1232}
                  height={1085}
                  sizes="180px"
                  className="aspect-[9/17] w-full rounded-[1.1rem] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Floating feature chips */}
          <div className="chip absolute -left-2 top-6 animate-float [animation-delay:.5s] sm:-left-8">
            <span>⚡</span> Loads fast
          </div>
          <div className="chip absolute -left-1 bottom-10 animate-float [animation-delay:1.5s] sm:-left-6">
            <span>🔍</span> Google-ready
          </div>
          <div className="chip absolute -top-4 right-6 animate-float [animation-delay:1s]">
            <span>📱</span> Mobile-first
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-6xl px-5 pb-14">
        <div className="grid grid-cols-3 divide-x divide-base-300 rounded-2xl border border-base-300 bg-base-100/70 py-5 shadow-lg backdrop-blur">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <div className="text-2xl font-extrabold text-primary sm:text-4xl">
                <CountUp end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium text-base-content/60 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
