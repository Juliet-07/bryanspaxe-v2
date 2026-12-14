import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gsap, ScrollTrigger, reduceMotion } from "../lib/gsap";
import { useScroll } from "./ScrollProvider";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

/**
 * App-wide state:
 *  - `loaded`: the preloader has finished (page intros wait for it)
 *  - `enterDelay`: extra seconds page intros wait while the wipe transition is still covering the page
 *  - `go(to, title)`: navigate with the wipe transition
 * Also scrolls to the top (or to the #hash) whenever the route changes.
 */
export function AppProvider({ children }) {
  const [loaded, setLoaded] = useState(false);
  const enterDelay = useRef(0);
  const busy = useRef(false);
  const wipe = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToY, scrollToId } = useScroll();

  // route change: top of page (a #hash link on the same page keeps its place and scrolls to the section)
  const prevPath = useRef(null);
  useLayoutEffect(() => {
    if (!location.hash || prevPath.current !== location.pathname) scrollToY(0, { immediate: true });
    prevPath.current = location.pathname;
  }, [location.pathname, location.hash, location.key, scrollToY]);

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToId(id, { immediate: location.key === "default" });
    }, 80);
    return () => clearTimeout(t);
  }, [location.pathname, location.hash, location.key, scrollToId]);

  const go = useCallback(
    (to, title = "") => {
      const url = new URL(to, window.location.origin);
      if (url.pathname === window.location.pathname || reduceMotion() || busy.current) {
        navigate(to);
        return;
      }
      busy.current = true;
      const w = wipe.current;
      w.querySelector(".ttl span").textContent = title;
      enterDelay.current = 0.7;
      gsap
        .timeline({
          onComplete() {
            busy.current = false;
            enterDelay.current = 0;
            gsap.set(w, { visibility: "hidden" });
          },
        })
        .set(w, { visibility: "visible" })
        .set(".wipe-l1,.wipe-l2", { yPercent: 100 })
        .to(".wipe-l1", { yPercent: 0, duration: 0.55, ease: "power4.inOut" })
        .to(".wipe-l2", { yPercent: 0, duration: 0.55, ease: "power4.inOut" }, 0.08)
        .fromTo(".wipe-ttl", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.4)
        .add(() => navigate(to))
        .to(".wipe-ttl", { opacity: 0, y: -20, duration: 0.3, ease: "power2.in" }, "+=.15")
        .to(".wipe-l2", { yPercent: -100, duration: 0.6, ease: "power4.inOut" })
        .to(".wipe-l1", { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, "<.08");
    },
    [navigate]
  );

  const value = useMemo(() => ({ loaded, setLoaded, enterDelay, go }), [loaded, go]);

  return (
    <AppContext.Provider value={value}>
      {children}
      {/* page-transition curtain */}
      <div ref={wipe} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[120]">
        <div className="wipe-l1 absolute inset-0 translate-y-full bg-royal" />
        <div className="wipe-l2 absolute inset-0 grid translate-y-full place-items-center bg-ink">
          <div className="ttl wipe-ttl flex items-center gap-[18px] font-display text-[clamp(28px,4vw,56px)] font-extrabold leading-none tracking-[-.02em] text-white opacity-0 stretch-120">
            <img src="/images/brand/bryanspaxe-mark.png" alt="" className="w-11" />
            <span />
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}
