import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reduceMotion } from "../lib/gsap";

const ScrollContext = createContext(null);
export const useScroll = () => useContext(ScrollContext);

/** Smooth scrolling (Lenis) wired into GSAP's ScrollTrigger. */
export function ScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const velocity = useRef(0);

  useEffect(() => {
    if (reduceMotion()) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", (e) => {
      velocity.current = e.velocity;
      ScrollTrigger.update();
    });
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToY = useCallback((y, { immediate = false } = {}) => {
    const lenis = lenisRef.current;
    // Lenis caches the page height; after a route change it is stale, so measure again first
    lenis?.resize();
    if (lenis) lenis.scrollTo(y, { immediate, force: true, duration: 1.4 });
    else window.scrollTo({ top: y, behavior: immediate || reduceMotion() ? "auto" : "smooth" });
  }, []);

  const scrollToId = useCallback(
    (id, opts) => {
      const el = document.getElementById(id);
      if (!el) return;
      lenisRef.current?.resize();
      const offset = id === "about" ? 40 : 70;
      scrollToY(el.getBoundingClientRect().top + window.scrollY - offset, opts);
    },
    [scrollToY]
  );

  const value = useMemo(
    () => ({
      velocity,
      scrollToY,
      scrollToId,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [scrollToY, scrollToId]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
