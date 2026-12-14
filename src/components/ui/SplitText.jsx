import { Children, cloneElement, isValidElement, useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import { useApp } from "../../context/AppProvider";

// Wrap every word in a clipped box so it can slide up. Works through nested elements like <span> or <em>.
export function split(children) {
  return Children.map(children, (child, ci) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .map((tok, i) => {
          if (!tok) return null;
          if (!tok.trim()) return tok;
          return (
            <span className="sw" key={`${ci}-${i}`}>
              <span>{tok}</span>
            </span>
          );
        });
    }
    if (isValidElement(child)) return cloneElement(child, undefined, split(child.props.children));
    return child;
  });
}

/** Headline whose words slide up when it scrolls into view (or straight away if it is already on screen). */
export default function SplitText({ as: Tag = "h2", hero = false, delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const { loaded, enterDelay } = useApp();

  useGSAP(
    () => {
      if (reduceMotion()) return;
      const words = ref.current.querySelectorAll(".sw > span");
      if (!loaded) {
        gsap.set(words, { yPercent: 115 }); // hold until the preloader has finished
        return;
      }
      const tween = { yPercent: 115, duration: hero ? 1.3 : 1.1, ease: "power4.out", stagger: hero ? 0.06 : 0.035 };
      if (ref.current.getBoundingClientRect().top < window.innerHeight) {
        gsap.from(words, { ...tween, delay: delay + enterDelay.current + (hero ? 0.2 : 0.15) });
      } else {
        gsap.from(words, { ...tween, scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } });
      }
    },
    { scope: ref, dependencies: [loaded], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {split(children)}
    </Tag>
  );
}
