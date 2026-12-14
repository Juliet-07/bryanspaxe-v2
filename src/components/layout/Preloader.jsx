import { useRef, useState } from "react";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import { useApp } from "../../context/AppProvider";

let played = false; // only on the first visit of a session

export default function Preloader() {
  const { setLoaded } = useApp();
  const ref = useRef(null);
  const pct = useRef(null);
  const [gone, setGone] = useState(played);

  useGSAP(
    () => {
      if (played || reduceMotion()) {
        played = true;
        setLoaded(true);
        setGone(true);
        return;
      }
      const o = { v: 0 };
      gsap
        .timeline({
          onComplete() {
            played = true;
            setLoaded(true);
            setGone(true);
          },
        })
        .to(o, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => (pct.current.textContent = String(Math.round(o.v)).padStart(3, "0")) })
        .to(".pre-core", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" })
        .to(".pre-p1", { yPercent: -100, duration: 0.8, ease: "power4.inOut" })
        .to(".pre-p2", { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "<.1");
    },
    { scope: ref }
  );

  if (gone) return null;
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] grid place-items-center">
      <div className="pre-p2 absolute inset-0 bg-royal" />
      <div className="pre-p1 absolute inset-0 bg-ink" />
      <div className="pre-core relative grid justify-items-center gap-[22px] text-white">
        <div className="relative grid h-[84px] w-[84px] place-items-center">
          <img src="/images/brand/bryanspaxe-mark.png" alt="" className="w-16" />
          <svg viewBox="0 0 84 84" fill="none" className="absolute inset-0 animate-spin2">
            <circle cx="42" cy="42" r="40" stroke="rgba(140,150,255,.25)" strokeWidth="1.5" />
            <path d="M42 2a40 40 0 0 1 40 40" stroke="#3EE05E" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <span className="pl-[.5em] font-display text-[13px] font-extrabold leading-none tracking-[.5em] text-white stretch-125">BRYANSPAXE</span>
        <span ref={pct} className="font-mono text-[13px] leading-none tracking-[.2em] text-white/60">000</span>
      </div>
    </div>
  );
}
