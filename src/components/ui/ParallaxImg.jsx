import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";

/**
 * Image that drifts as you scroll. The parent must be `relative overflow-hidden`,
 * and `className` should make the image taller than the parent (e.g. h-[125%] -top-[12%]).
 */
export default function ParallaxImg({ src, alt = "", amount = 0.12, className = "", ...rest }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (reduceMotion()) return;
      gsap.fromTo(
        ref.current,
        { yPercent: -amount * 50 },
        { yPercent: amount * 50, ease: "none", scrollTrigger: { trigger: ref.current.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
      );
    },
    { scope: ref, dependencies: [src, amount], revertOnUpdate: true }
  );
  return <img ref={ref} src={src} alt={alt} className={`absolute w-full object-cover ${className}`} {...rest} />;
}
