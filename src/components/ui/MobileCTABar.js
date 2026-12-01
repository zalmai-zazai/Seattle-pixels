import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/utils/siteConfig";

/**
 * Sticky action bar for phones: slides up after the visitor scrolls past the
 * hero, so "Call" and "Get a Free Quote" are always one thumb-tap away.
 */
export default function MobileCTABar() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const hidden = router.pathname.startsWith("/appointments") || router.pathname.startsWith("/account");

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      setShow(window.scrollY > 520 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 transition-transform duration-500 ease-out ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2 rounded-2xl border border-base-300/60 bg-base-100/85 p-2 shadow-2xl backdrop-blur-xl">
        <a
          href={PHONE_HREF}
          aria-label={`Call ${PHONE_DISPLAY}`}
          className="btn btn-ghost flex-1 rounded-xl border border-base-300 text-base font-semibold active:scale-95"
        >
          <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
          </svg>
          Call
        </a>
        <Link
          href="/contact-us"
          className="btn btn-primary flex-[2] rounded-xl text-base font-semibold shadow-lg shadow-primary/30 active:scale-95 shine"
        >
          Get a Free Quote
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
