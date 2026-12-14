import { useEffect, useRef } from "react";
import { reduceMotion } from "../../lib/gsap";

const TAGS = ["FT", "PT", "TT", "LT", "AT", "FIC", "PIC", "TIC", "LIC", "FV", "XV", "PLC"];

/** Decorative P&ID-style diagram: instrument bubbles, valves and control signals with pulses travelling along the lines. */
export default function ControlLoopCanvas({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const cx = cv.getContext("2d");
    const rm = reduceMotion();
    let W, H, nodes = [], edges = [], pulses = [], raf, visible = false;
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    function build() {
      const d = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
      seed = 11;
      nodes = [];
      edges = [];
      const cell = W < 700 ? 100 : 140, grid = [];
      for (let j = 0; j * cell < H + cell; j++) {
        for (let i = 0; i * cell < W + cell; i++) {
          if (rnd() < 0.4) continue;
          const n = { x: Math.round((i * cell + (rnd() - 0.5) * cell * 0.5) / 6) * 6, y: Math.round((j * cell + 30 + (rnd() - 0.5) * cell * 0.5) / 6) * 6, t: rnd(), tag: `${TAGS[(rnd() * TAGS.length) | 0]}-${100 + ((rnd() * 400) | 0)}`, i, j };
          nodes.push(n);
          (grid[j] = grid[j] || [])[i] = n;
        }
      }
      nodes.forEach((n) => {
        [[grid[n.j]?.[n.i + 1] || grid[n.j]?.[n.i + 2], 0.62], [grid[n.j + 1]?.[n.i], 0.45]].forEach(([b, pr]) => {
          if (b && rnd() < 0.9) {
            const el = rnd() < 0.5 ? { x: b.x, y: n.y } : { x: n.x, y: b.y };
            const s1 = Math.hypot(el.x - n.x, el.y - n.y), s2 = Math.hypot(b.x - el.x, b.y - el.y);
            edges.push({ p: [n, el, b], s: [s1, s2], len: s1 + s2, sig: rnd() > pr });
          }
        });
      });
    }
    const at = (e, d) => {
      if (d <= e.s[0]) {
        const f = e.s[0] ? d / e.s[0] : 0;
        return [e.p[0].x + (e.p[1].x - e.p[0].x) * f, e.p[0].y + (e.p[1].y - e.p[0].y) * f];
      }
      const f = e.s[1] ? (d - e.s[0]) / e.s[1] : 0;
      return [e.p[1].x + (e.p[2].x - e.p[1].x) * f, e.p[1].y + (e.p[2].y - e.p[1].y) * f];
    };
    function frame() {
      cx.clearRect(0, 0, W, H);
      edges.forEach((e) => {
        cx.beginPath();
        cx.moveTo(e.p[0].x, e.p[0].y);
        cx.lineTo(e.p[1].x, e.p[1].y);
        cx.lineTo(e.p[2].x, e.p[2].y);
        cx.setLineDash(e.sig ? [3, 5] : []);
        cx.strokeStyle = e.sig ? "rgba(62,224,94,.25)" : "rgba(140,150,255,.25)";
        cx.lineWidth = e.sig ? 1 : 1.5;
        cx.stroke();
      });
      cx.setLineDash([]);
      if (!rm && Math.random() < 0.2 && edges.length) pulses.push({ e: edges[(Math.random() * edges.length) | 0], d: 0, v: 1.2 + Math.random() * 2 });
      pulses = pulses.filter((p) => (p.d += p.v) < p.e.len);
      pulses.forEach((p) => {
        const [x, y] = at(p.e, p.d);
        cx.fillStyle = p.e.sig ? "rgba(62,224,94,.2)" : "rgba(150,160,255,.22)";
        cx.beginPath();
        cx.arc(x, y, 7, 0, 6.283);
        cx.fill();
        cx.fillStyle = p.e.sig ? "#3EE05E" : "#C9CDFF";
        cx.beginPath();
        cx.arc(x, y, 2, 0, 6.283);
        cx.fill();
      });
      nodes.forEach((n) => {
        cx.strokeStyle = "rgba(170,185,255,.45)";
        cx.fillStyle = "#071029";
        cx.lineWidth = 1.2;
        cx.beginPath();
        if (n.t < 0.6) {
          cx.arc(n.x, n.y, 13, 0, 6.283);
          cx.fill();
          cx.stroke();
          cx.beginPath();
          cx.moveTo(n.x - 13, n.y);
          cx.lineTo(n.x + 13, n.y);
          cx.stroke();
          cx.fillStyle = "rgba(255,255,255,.5)";
          cx.font = '500 9px "IBM Plex Mono",monospace';
          cx.textAlign = "center";
          cx.fillText(n.tag.split("-")[0], n.x, n.y - 3);
        } else if (n.t < 0.8) {
          cx.moveTo(n.x - 12, n.y - 8);
          cx.lineTo(n.x + 12, n.y + 8);
          cx.lineTo(n.x + 12, n.y - 8);
          cx.lineTo(n.x - 12, n.y + 8);
          cx.closePath();
          cx.fill();
          cx.stroke();
        } else {
          cx.rect(n.x - 14, n.y - 14, 28, 28);
          cx.fill();
          cx.stroke();
          cx.fillStyle = "rgba(62,224,94,.6)";
          cx.font = '500 10px "IBM Plex Mono",monospace';
          cx.textAlign = "left";
          cx.fillText(n.tag, n.x + 20, n.y + 24);
        }
      });
      if (visible && !rm) raf = requestAnimationFrame(frame);
    }
    build();
    frame();
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !rm) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(cv);
    const resize = () => {
      build();
      frame();
    };
    addEventListener("resize", resize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
