import { useEffect, useRef, useState } from "react";

/**
 * useInView — true once the element has scrolled into view (fires once).
 */
export function useInView({ threshold = 0.15, rootMargin = "0px 0px -40px 0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

const variants = {
  up: "translate-y-8",
  down: "-translate-y-8",
  left: "translate-x-8",
  right: "-translate-x-8",
  zoom: "scale-95",
  fade: "",
};

/**
 * <Reveal> — fades/slides its children in when they scroll into view.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  from = "up",
  delay = 0,
  className = "",
  ...rest
}) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal transition-all duration-700 ease-out will-change-transform ${
        inView ? "opacity-100 translate-x-0 translate-y-0 scale-100" : `opacity-0 ${variants[from] || ""}`
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
