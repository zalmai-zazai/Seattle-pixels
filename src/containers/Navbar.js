import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import MoonIcon from "@heroicons/react/24/outline/MoonIcon";
import SunIcon from "@heroicons/react/24/outline/SunIcon";
import { useTheme } from "@/contexts/ThemeContext";
import NavProfileLinks from "./NavProfileLinks";
import { PHONE_DISPLAY, PHONE_HREF } from "@/utils/siteConfig";

export const NAV_LINKS = [
  { href: "/", label: "Home", icon: "home", mobileOnly: true },
  { href: "/about-us", label: "About", icon: "groups" },
  { href: "/pricing", label: "Pricing", icon: "sell" },
  { href: "/industries", label: "Industries", icon: "storefront" },
  { href: "/blogs", label: "Blog", icon: "article" },
  { href: "/faqs", label: "FAQs", icon: "help" },
  { href: "/contact-us", label: "Contact", icon: "call" },
];

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "seattle-light";
  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle relative overflow-hidden"
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
    >
      <SunIcon
        className={`absolute h-5 w-5 transition-all duration-500 ${
          isLight ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <MoonIcon
        className={`absolute h-5 w-5 transition-all duration-500 ${
          isLight ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}

function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Shrink + glass effect once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  // Lock page scroll while the menu is open, close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const logoSize = `h-auto transition-all duration-300 ${
    scrolled ? "w-40 sm:w-52" : "w-44 sm:w-60"
  }`;

  const isActive = (href) =>
    href === "/" ? router.pathname === "/" : router.pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled || open
            ? "bg-base-100/80 shadow-lg shadow-base-content/5 backdrop-blur-xl border-b border-base-300/60"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <Link href="/" aria-label="Seattle Pixels home" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Seattle Pixels"
              width={600}
              height={204}
              priority
              sizes="(max-width: 640px) 176px, 240px"
              className={`logo-light ${logoSize}`}
            />
            <Image
              src="/logo-dark.png"
              alt="Seattle Pixels"
              width={600}
              height={204}
              priority
              sizes="(max-width: 640px) 176px, 240px"
              className={`logo-dark ${logoSize}`}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.filter((l) => !l.mobileOnly).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-underline relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive(link.href)
                      ? "text-primary is-active"
                      : "text-base-content/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/contact-us"
              className="btn btn-primary btn-sm hidden sm:inline-flex rounded-full px-5 shadow-md shadow-primary/30 shine"
            >
              Free Quote
            </Link>

            {/* Animated hamburger */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="btn btn-ghost btn-circle lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className="relative block h-4 w-6">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                    open ? "top-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                    open ? "opacity-0 translate-x-3" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                    open ? "top-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${
          open ? "visible" : "invisible"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-base-content/30 backdrop-blur-sm transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-0 top-0 max-h-[100dvh] overflow-y-auto rounded-b-3xl bg-base-100 px-5 pb-8 pt-24 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <ul className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className={`transition-all duration-500 ${
                  open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
                }`}
                style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center gap-3 rounded-2xl border p-4 font-semibold transition-all active:scale-95 ${
                    isActive(link.href)
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-base-300 bg-base-200/60 text-base-content"
                  }`}
                >
                  <span className="material-symbols-outlined text-primary">{link.icon}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className={`mt-6 grid gap-3 transition-all duration-500 ${
              open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: open ? "450ms" : "0ms" }}
          >
            <Link
              href="/contact-us"
              tabIndex={open ? 0 : -1}
              className="btn btn-primary btn-lg rounded-2xl shadow-lg shadow-primary/30 shine"
            >
              Get a Free Quote
            </Link>
            <a
              href={PHONE_HREF}
              tabIndex={open ? 0 : -1}
              className="btn btn-outline btn-lg rounded-2xl"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <ul className="menu mt-4 p-0">
            <NavProfileLinks />
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
