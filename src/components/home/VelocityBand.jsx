import { useEffect, useRef } from "react";
import { useScroll } from "../../context/ScrollProvider";
import { reduceMotion } from "../../lib/gsap";

const text = ["PROCUREMENT", "INSTALLATION", "COMMISSIONING", "MAINTENANCE"];

/** Outlined marquee that speeds up, and reverses, with your scroll speed. */
export default function VelocityBand() {
  const ref = useRef(null);
  const { velocity } = useScroll();
  useEffect(() => {
    if (reduceMotion()) return undefined;
    let x = 0, dir = 1, raf;
    const loop = () => {
      const el = ref.current;
      const half = el.scrollWidth / 2;
      const v = velocity.current || 0;
      if (v) dir = v > 0 ? 1 : -1;
      x -= (1.2 + Math.min(Math.abs(v), 40) * 0.35) * dir;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      velocity.current = v * 0.92;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [velocity]);
  const span = (
    <span className="flex items-center gap-[.4em] whitespace-nowrap pr-[.4em] font-display text-[clamp(60px,9vw,150px)] font-black leading-none tracking-[-.03em] text-transparent [-webkit-text-stroke:1px_rgba(140,150,255,.45)] stretch-125">
      {text.map((t) => (
        <span key={t} className="flex items-center gap-[.4em]">
          {t} <em className="text-[.4em] not-italic text-signal-lit [-webkit-text-stroke:0]">●</em>
        </span>
      ))}
    </span>
  );
  return (
    <section aria-hidden="true" className="overflow-hidden border-y border-line-d bg-ink py-10">
      <div ref={ref} className="flex w-max will-change-transform">
        {span}
        {span}
      </div>
    </section>
  );
}
