import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { PHONE_DISPLAY, PHONE_HREF } from "@/utils/siteConfig";

function CTA2() {
  return (
    <section className="bg-base-100 px-5 py-20 lg:py-28">
      <Reveal from="zoom" className="mx-auto max-w-5xl">
        <div className="animated-gradient relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white shadow-2xl shadow-primary/30 sm:px-12">
          <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl animate-blob" aria-hidden="true" />
          <div className="absolute -bottom-12 -right-10 h-48 w-48 rounded-full bg-orange-300/30 blur-2xl animate-blob [animation-delay:4s]" aria-hidden="true" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Ready for a website that works as hard as you do?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              Get a free quote in 24 hours. No pressure, no obligation.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact-us"
                className="btn btn-lg rounded-2xl border-0 bg-white px-8 font-bold text-primary shadow-xl hover:bg-white/90 active:scale-95 shine"
              >
                Get My Free Quote
              </Link>
              <a
                href={PHONE_HREF}
                className="btn btn-lg rounded-2xl border-2 border-white/70 bg-transparent px-8 font-semibold text-white hover:border-white hover:bg-white/10 active:scale-95"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default CTA2;
