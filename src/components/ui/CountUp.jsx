import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";

/** Number that counts up from zero when scrolled into view. */
export default function CountUp({ to }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (reduceMotion()) return;
      const o = { v: 0 };
      ref.current.textContent = "0";
      gsap.to(o, {
        v: to,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => (ref.current.textContent = Math.round(o.v)),
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
      });
    },
    { scope: ref, dependencies: [to], revertOnUpdate: true }
  );
  return <span ref={ref}>{to}</span>;
}
