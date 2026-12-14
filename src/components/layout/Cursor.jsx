import { useEffect, useRef, useState } from "react";
import { finePointer, reduceMotion } from "../../lib/gsap";

/** Custom dot-and-ring cursor (mouse only) plus the magnetic pull on [data-magnetic] buttons. */
export default function Cursor() {
  const [on] = useState(() => finePointer() && !reduceMotion());
  const dot = useRef(null);
  const ring = useRef(null);
  const ringBox = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!on) return undefined;
    document.body.classList.add("has-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.current.style.transform = `translate(${mx}px,${my}px)`;
      // magnetic buttons
      const m = e.target.closest?.("[data-magnetic]");
      document.querySelectorAll("[data-magnetic].mag").forEach((x) => {
        if (x !== m) {
          x.classList.remove("mag");
          x.style.transform = "";
        }
      });
      if (m) {
        const b = m.getBoundingClientRect();
        m.classList.add("mag");
        m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
      }
    };
    const over = (e) => {
      const t = e.target.closest?.("[data-cursor],a,button,input,select,textarea,label");
      const cursorLabel = t?.dataset?.cursor;
      const box = ringBox.current;
      box.dataset.state = cursorLabel ? "label" : t ? "hover" : "";
      label.current.textContent = cursorLabel || "";
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    loop();
    return () => {
      document.body.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      cancelAnimationFrame(raf);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150]">
        <i className="absolute -left-[3px] -top-[3px] block h-1.5 w-1.5 rounded-full bg-signal-lit" />
      </div>
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150]">
        <div
          ref={ringBox}
          className="group absolute left-0 top-0 grid h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(140,150,255,.6)] transition-[width,height,background,border-color] duration-300 ease-out data-[state=hover]:h-[58px] data-[state=hover]:w-[58px] data-[state=hover]:border-signal-lit data-[state=hover]:bg-[rgba(62,224,94,.08)] data-[state=label]:h-[92px] data-[state=label]:w-[92px] data-[state=label]:border-signal-lit data-[state=label]:bg-signal-lit"
        >
          <span ref={label} className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[.1em] text-ink opacity-0 transition-opacity duration-200 group-data-[state=label]:opacity-100" />
        </div>
      </div>
    </>
  );
}
