import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import { useApp } from "../../context/AppProvider";

/**
 * Fades and lifts its content in when scrolled into view.
 * `stagger` animates the direct children one after another instead of the element as a whole.
 */
export default function Reveal({ as: Tag = "div", stagger = false, delay = 0, y = 50, className = "", deps = [], children, ...rest }) {
  const ref = useRef(null);
  const { loaded, enterDelay } = useApp();

  useGSAP(
    () => {
      if (reduceMotion()) return;
      const el = ref.current;
      const targets = stagger ? [...el.children] : el;
      if (stagger && !targets.length) return;
      if (!loaded) {
        gsap.set(targets, { opacity: 0 });
        return;
      }
      const intro = el.getBoundingClientRect().top < window.innerHeight;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.05,
        ease: "power3.out",
        stagger: stagger ? 0.09 : 0,
        delay: intro ? delay + enterDelay.current + 0.35 : delay,
        scrollTrigger: intro ? undefined : { trigger: el, start: "top 90%", once: true },
      });
    },
    { scope: ref, dependencies: [loaded, ...deps], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
