import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useScroll } from "./ScrollProvider";

const LightboxContext = createContext(null);
export const useLightbox = () => useContext(LightboxContext);

/** Full-screen image viewer. open([{ src, alt, caption }], startIndex) */
export function LightboxProvider({ children }) {
  const [state, setState] = useState({ open: false, list: [], i: 0 });
  const { stop, start } = useScroll();
  const closeRef = useRef(null);

  const open = useCallback((list, i = 0) => setState({ open: true, list, i }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const step = useCallback((d) => setState((s) => ({ ...s, i: (s.i + d + s.list.length) % s.list.length })), []);

  useEffect(() => {
    if (!state.open) return undefined;
    stop();
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      start();
    };
  }, [state.open, close, step, stop, start]);

  const value = useMemo(() => ({ open, isOpen: state.open }), [open, state.open]);
  const cur = state.list[state.i];
  const btn =
    "absolute grid h-[54px] w-[54px] cursor-pointer place-items-center rounded-full border border-white/30 bg-white/5 text-white hover:bg-white hover:text-ink";

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {state.open && cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[140] grid place-items-center bg-[rgba(4,10,28,.94)] px-3 py-[70px] md:px-20 md:py-[60px]"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <img src={cur.src} alt={cur.alt || ""} className="max-h-[calc(100vh-140px)] max-w-full rounded-[10px] shadow-[0_30px_80px_rgba(0,0,0,.6)]" />
          <button ref={closeRef} type="button" aria-label="Close" className={`${btn} right-5 top-5`} onClick={close}>✕</button>
          {state.list.length > 1 && (
            <>
              <button type="button" aria-label="Previous image" className={`${btn} bottom-3.5 left-5 md:bottom-auto md:top-1/2 md:-translate-y-1/2`} onClick={() => step(-1)}>←</button>
              <button type="button" aria-label="Next image" className={`${btn} bottom-3.5 right-5 md:bottom-auto md:top-1/2 md:-translate-y-1/2`} onClick={() => step(1)}>→</button>
            </>
          )}
          <span className="absolute inset-x-0 bottom-[22px] text-center font-mono text-[13px] text-white/65">
            {state.i + 1} / {state.list.length}
            {cur.caption ? ` · ${cur.caption}` : ""}
          </span>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
