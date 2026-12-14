import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "../../data/projects";
import { projectPath } from "../../lib/routes";
import dots from "../../data/map-dots.json";
import TLink from "../ui/TLink";
import { reduceMotion } from "../../lib/gsap";

const HQ = [6.47, 3.22]; // head office, Amuwo-Odofin, Lagos
const R = dots.rows.length;
const C = dots.rows[0].length;
// latitude/longitude -> percentage position on the dot map
const pos = ([lat, lon]) => [(((lon - dots.lon0) / dots.step) / (C - 1)) * 100, (((dots.lat1 - lat) / dots.step) / (R - 1)) * 100];

const labels = [["Nigeria", [10.2, 6.6]], ["Ghana", [8.4, -2.6]], ["Gulf of Guinea", [4.3, 2.2]]];

/** Dot-matrix map of West Africa with a pin per mapped project and animated lines from head office. */
export default function FootprintMap({ intro = null }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const [active, setActive] = useState(null);
  const mapped = useMemo(() => projects.filter((p) => p.coords), []);
  const hq = pos(HQ);

  useEffect(() => {
    const cv = canvas.current;
    const cx = cv.getContext("2d");
    const t0 = performance.now();
    let raf;
    const rm = reduceMotion();
    function draw(now) {
      const w = box.current.clientWidth, h = box.current.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr)) {
        cv.width = w * dpr;
        cv.height = h * dpr;
      }
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, w, h);
      const sx = w / (C - 1), sy = h / (R - 1), t = (now - t0) / 1000;
      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const v = dots.rows[r][c];
          if (v === "0") continue;
          const x = c * sx, y = r * sy;
          cx.beginPath();
          if (v === "2") {
            const wv = 0.55 + 0.45 * Math.sin(t * 1.4 - c * 0.12 + r * 0.05);
            cx.fillStyle = `rgba(140,150,255,${0.35 + 0.35 * wv})`;
            cx.arc(x, y, Math.min(sx, sy) * 0.3, 0, 6.283);
          } else {
            cx.fillStyle = "rgba(140,150,255,.16)";
            cx.arc(x, y, Math.min(sx, sy) * 0.22, 0, 6.283);
          }
          cx.fill();
        }
      }
      const hx = (hq[0] / 100) * w, hy = (hq[1] / 100) * h;
      mapped.forEach((p, i) => {
        const [qx, qy] = pos(p.coords);
        const px = (qx / 100) * w, py = (qy / 100) * h;
        const mx = (hx + px) / 2, my = Math.min(hy, py) - Math.hypot(px - hx, py - hy) * 0.35;
        cx.strokeStyle = "rgba(62,224,94,.35)";
        cx.lineWidth = 1;
        cx.setLineDash([3, 4]);
        cx.beginPath();
        cx.moveTo(hx, hy);
        cx.quadraticCurveTo(mx, my, px, py);
        cx.stroke();
        cx.setLineDash([]);
        const k = (t * 0.35 + i * 0.17) % 1, q = 1 - k;
        cx.fillStyle = "#3EE05E";
        cx.beginPath();
        cx.arc(q * q * hx + 2 * q * k * mx + k * k * px, q * q * hy + 2 * q * k * my + k * k * py, 2.2, 0, 6.283);
        cx.fill();
      });
      if (!rm) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mapped, hq]);

  const tip = "pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-[10px] bg-white px-3 py-2.5 text-left font-body text-[13px] font-semibold leading-[1.3] text-ink opacity-0 shadow-[0_12px_30px_rgba(0,0,0,.35)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100";
  const pin = "group absolute z-[2] block h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 cursor-pointer";
  const pinDot = "before:absolute before:inset-1 before:rounded-full after:absolute after:inset-0 after:animate-pulse2 after:rounded-full after:border";

  return (
    <div className="grid grid-cols-1 items-center gap-[clamp(30px,4vw,60px)] lg:grid-cols-[4fr_8fr]">
      <div>
        {intro}
        <ul className="mt-[34px] list-none border-t border-line-d">
          {projects.map((p, i) => (
            <li key={p.id}>
              <TLink
                to={projectPath(p)}
                onMouseEnter={() => setActive(p.id)}
                onFocus={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
                className={`grid grid-cols-[30px_1fr_auto] items-center gap-3 border-b border-line-d px-1 py-[15px] no-underline transition-all duration-300 hover:bg-white/5 hover:pl-3 hover:text-white ${active === p.id ? "bg-white/5 pl-3 text-white" : "text-white/70"}`}
              >
                <span className={`font-mono text-xs leading-none ${active === p.id ? "text-signal-lit" : "text-white/45"}`}>{String(i + 1).padStart(2, "0")}</span>
                <b className="font-semibold">{p.client}</b>
                <small className="font-mono text-xs leading-none text-white/45">{p.location || "—"}</small>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
      <div ref={box} className="relative aspect-[96/54] w-full">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        {labels.map(([t, ll]) => {
          const [x, y] = pos(ll);
          return (
            <span key={t} style={{ left: `${x}%`, top: `${y}%` }} className="absolute font-mono text-[11px] uppercase leading-none tracking-[.2em] text-white/35">
              {t}
            </span>
          );
        })}
        <TLink to="/#contact" aria-label="Head office, Amuwo-Odofin, Lagos" style={{ left: `${hq[0]}%`, top: `${hq[1]}%` }} className={`${pin} ${pinDot} before:bg-white before:shadow-[0_0_0_4px_rgba(255,255,255,.25)] after:border-white`}>
          <span className={tip}>Head office<small className="block font-mono text-[11px] font-medium text-steel">Amuwo-Odofin, Lagos</small></span>
        </TLink>
        {mapped.map((p) => {
          const [x, y] = pos(p.coords);
          const on = active === p.id;
          return (
            <TLink
              key={p.id}
              to={projectPath(p)}
              aria-label={`${p.client}, ${p.location}`}
              onMouseEnter={() => setActive(p.id)}
              onMouseLeave={() => setActive(null)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`${pin} ${pinDot} ${on ? "before:bg-white" : "before:bg-signal-lit"} before:shadow-[0_0_0_4px_rgba(62,224,94,.25)] after:border-signal-lit`}
            >
              <span className={`${tip} ${on ? "!translate-y-0 !opacity-100" : ""}`}>{p.client}<small className="block font-mono text-[11px] font-medium text-steel">{p.location}</small></span>
            </TLink>
          );
        })}
      </div>
    </div>
  );
}
