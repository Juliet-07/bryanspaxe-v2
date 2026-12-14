import { useCallback, useEffect, useRef, useState } from "react";
import { catalogue } from "../../data/catalogue";
import { useLightbox } from "../../context/LightboxProvider";
import { reduceMotion } from "../../lib/gsap";
import { ArrowLeft, ArrowRight } from "../ui/Icons";

const pages = catalogue.pages;
const SPREADS = [[null, 0], [1, 2], [3, 4], [5, null]]; // cover alone, two spreads, back cover alone
const spreadOf = (page) => SPREADS.findIndex((sp) => sp.includes(page));

function Page({ side, i, onOpen }) {
  const base = "absolute bottom-0 top-0 w-1/2 overflow-hidden bg-white shadow-[0_30px_70px_rgba(0,0,0,.35)] max-[760px]:w-full";
  if (i === null) return <div className={`${base} ${side === "l" ? "left-0" : "right-0"} !bg-transparent !shadow-none`} />;
  const shade = side === "l" ? "after:bg-[linear-gradient(90deg,transparent_85%,rgba(0,0,0,.18))]" : "after:bg-[linear-gradient(90deg,rgba(0,0,0,.18),transparent_15%)]";
  return (
    <div className={`${base} after:pointer-events-none after:absolute after:inset-0 max-[760px]:after:hidden ${shade} ${side === "l" ? "left-0 rounded-l-md" : "right-0 rounded-r-md max-[760px]:rounded-md"}`}>
      <button type="button" onClick={() => onOpen(i)} aria-label={`Enlarge catalogue page ${i + 1}`} className="block h-full w-full cursor-zoom-in">
        <img src={pages[i]} alt={`Catalogue page ${i + 1}`} className="h-full w-full object-cover" />
      </button>
    </div>
  );
}

/** Two-page flipbook with a 3D page turn (desktop). On phones it shows one page at a time. */
export default function Flipbook() {
  const lb = useLightbox();
  const [spread, setSpread] = useState(0);
  const [single, setSingle] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [leaf, setLeaf] = useState(null); // { fwd, from, to } while a page is turning
  const leafRef = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const apply = () => setSingle(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const openLb = (i) => lb.open(pages.map((src, n) => ({ src, alt: `Catalogue page ${n + 1}`, caption: "Supply catalogue" })), i);

  const turn = useCallback(
    (dir, target) => {
      if (leaf) return;
      if (single) {
        const np = target ?? pageIdx + dir;
        if (np >= 0 && np < pages.length) setPageIdx(np);
        return;
      }
      const ns = target ?? spread + dir;
      if (ns < 0 || ns >= SPREADS.length || ns === spread) return;
      if (reduceMotion()) return setSpread(ns);
      setLeaf({ fwd: ns > spread, from: spread, to: ns });
    },
    [leaf, single, pageIdx, spread]
  );

  // run the page-turn animation, then settle on the new spread
  useEffect(() => {
    if (!leaf || !leafRef.current) return undefined;
    const a = leafRef.current.animate(
      [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${leaf.fwd ? -180 : 180}deg)` }],
      { duration: 900, easing: "cubic-bezier(.6,.05,.25,1)", fill: "forwards" }
    );
    a.onfinish = () => {
      setSpread(leaf.to);
      setLeaf(null);
    };
    return () => a.cancel();
  }, [leaf]);

  useEffect(() => {
    const key = (e) => {
      if (lb.isOpen) return;
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [turn, lb.isOpen]);

  const atStart = single ? pageIdx === 0 : spread === 0;
  const atEnd = single ? pageIdx === pages.length - 1 : spread === SPREADS.length - 1;
  const [l, r] = SPREADS[spread];
  const label = single ? `Page ${pageIdx + 1} of ${pages.length}` : spread === 0 ? "Cover" : spread === SPREADS.length - 1 ? "Back cover" : `Pages ${l + 1}–${r + 1}`;
  const isActiveThumb = (i) => (single ? i === pageIdx : i === l || i === r);

  // while turning, the page beneath the leaf already shows the destination
  const [shownL, shownR] = leaf ? (leaf.fwd ? [SPREADS[leaf.from][0], SPREADS[leaf.to][1]] : [SPREADS[leaf.to][0], SPREADS[leaf.from][1]]) : [l, r];

  const face = "absolute inset-0 overflow-hidden bg-white [backface-visibility:hidden]";
  return (
    <div>
      <div
        className="relative mx-auto aspect-[838/595] w-[min(100%,1060px)] [perspective:2600px] max-[760px]:aspect-[419/595] max-[760px]:w-[min(100%,440px)]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const d = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(d) > 40) turn(d < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {single ? (
          <Page side="r" i={pageIdx} onOpen={openLb} />
        ) : (
          <>
            <div className="max-[760px]:hidden"><Page side="l" i={shownL} onOpen={openLb} /></div>
            <Page side="r" i={shownR} onOpen={openLb} />
            {leaf && (
              <div
                ref={leafRef}
                className={`absolute bottom-0 top-0 z-[5] w-1/2 [transform-style:preserve-3d] ${leaf.fwd ? "right-0 origin-left" : "left-0 origin-right"}`}
              >
                <div className={`${face} ${(leaf.fwd ? SPREADS[leaf.from][1] : SPREADS[leaf.from][0]) === null ? "!bg-transparent" : ""}`}>
                  {(leaf.fwd ? SPREADS[leaf.from][1] : SPREADS[leaf.from][0]) !== null && <img src={pages[leaf.fwd ? SPREADS[leaf.from][1] : SPREADS[leaf.from][0]]} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className={`${face} [transform:rotateY(180deg)] ${(leaf.fwd ? SPREADS[leaf.to][0] : SPREADS[leaf.to][1]) === null ? "!bg-transparent" : ""}`}>
                  {(leaf.fwd ? SPREADS[leaf.to][0] : SPREADS[leaf.to][1]) !== null && <img src={pages[leaf.fwd ? SPREADS[leaf.to][0] : SPREADS[leaf.to][1]]} alt="" className="h-full w-full object-cover" />}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-[34px] flex items-center justify-center gap-5">
        <button type="button" aria-label="Previous pages" disabled={atStart} onClick={() => turn(-1)} className="grid h-14 w-14 cursor-pointer place-items-center rounded-full border border-line-d bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-30"><ArrowLeft /></button>
        <span className="min-w-[120px] text-center font-mono text-sm leading-none text-white/70">{label}</span>
        <button type="button" aria-label="Next pages" disabled={atEnd} onClick={() => turn(1)} className="grid h-14 w-14 cursor-pointer place-items-center rounded-full border border-line-d bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-30"><ArrowRight /></button>
      </div>
      <div className="mt-[26px] flex flex-wrap justify-center gap-1.5 min-[760px]:gap-2.5">
        {pages.map((src, i) => (
          <button key={src} type="button" aria-label={`Go to page ${i + 1}`} onClick={() => (single ? turn(0, i) : turn(0, spreadOf(i)))} className={`aspect-[419/595] w-11 cursor-pointer overflow-hidden rounded-sm outline outline-2 transition-[opacity,outline-color] duration-300 min-[760px]:w-[60px] ${isActiveThumb(i) ? "opacity-100 outline-signal-lit" : "opacity-45 outline-transparent"}`}>
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
