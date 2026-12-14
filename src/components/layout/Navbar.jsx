import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { services } from "../../data/services";
import { useScroll } from "../../context/ScrollProvider";
import TLink from "../ui/TLink";
import { ArrowRight, Chevron } from "../ui/Icons";
import { finePointer } from "../../lib/gsap";

const linkCls = "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-3.5 py-3 font-body text-[15px] font-medium leading-none text-white/80 no-underline transition-colors duration-200 hover:bg-white/10 hover:text-white";
const links = [
  { label: "About", to: "/#about" },
  { label: "Services", mega: true },
  { label: "Projects", to: "/projects", active: (p) => p.startsWith("/projects") },
  { label: "Supply catalogue", to: "/catalogue", active: (p) => p === "/catalogue" },
  { label: "Industries", to: "/#industries" },
  { label: "Contact", to: "/#contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [preview, setPreview] = useState(0);
  const megaRef = useRef(null);
  const { stop, start } = useScroll();
  const servicesActive = pathname === "/services" || services.some((s) => s.path === pathname);

  // hide on scroll down, show on scroll up, solid background once scrolled
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (y < last - 2) setHidden(false);
      else if (y > 400 && y > last + 2) setHidden(true);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const out = (e) => megaRef.current && !megaRef.current.contains(e.target) && setMega(false);
    const esc = (e) => e.key === "Escape" && (setMega(false), setMobile(false));
    document.addEventListener("click", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", out);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  useEffect(() => {
    if (mobile) stop();
    else start();
  }, [mobile, stop, start]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[90] transition-[background,transform,box-shadow] duration-500 ${solid ? "bg-[rgba(7,16,41,.86)] shadow-[0_1px_0_theme(colors.line-d)] backdrop-blur-[14px] backdrop-saturate-150" : ""} ${hidden && !mega ? "-translate-y-full" : ""}`}>
        <div className={`wrap flex items-center justify-between transition-[height] duration-300 ${solid ? "h-[70px]" : "h-[86px]"}`}>
          <TLink to="/" aria-label="Bryanspaxe home">
            <img src="/images/brand/bryanspaxe-lockup-white.png" alt="Bryanspaxe Integrated Services Limited" className="h-10 w-auto" />
          </TLink>
          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex list-none items-center gap-0.5">
              {links.map((l) =>
                l.mega ? (
                  <li key={l.label} ref={megaRef} className="relative" onMouseEnter={() => finePointer() && setMega(true)} onMouseLeave={() => finePointer() && setMega(false)}>
                    <button type="button" aria-expanded={mega} aria-controls="mega" onClick={() => setMega((v) => !v)} className={`${linkCls} ${mega || servicesActive ? "bg-white/10 !text-white" : ""}`}>
                      {l.label} <Chevron className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                    </button>
                    <div id="mega" className={`absolute left-1/2 top-[calc(100%+14px)] grid w-[min(860px,92vw)] -translate-x-1/2 grid-cols-[1.1fr_1fr] gap-3.5 rounded-[20px] border border-line-d bg-[rgba(10,22,54,.98)] p-3.5 shadow-[0_30px_80px_rgba(0,0,0,.45)] transition-all duration-[400ms] ease-out ${mega ? "visible translate-y-0 opacity-100" : "invisible translate-y-2.5 opacity-0"}`}>
                      <div className="grid gap-1">
                        {services.map((s, i) => (
                          <TLink key={s.id} to={s.path} onMouseEnter={() => setPreview(i)} className="grid grid-cols-[34px_1fr] items-start gap-3 whitespace-normal rounded-xl p-3.5 leading-[1.35] no-underline hover:bg-white/10">
                            <span className="font-mono text-xs leading-[1.6] text-signal-lit">{s.no}</span>
                            <span>
                              <b className="mb-1 block font-body text-[15px] font-semibold leading-tight text-white">{s.name}</b>
                              <small className="text-[13px] text-white/60">{s.menu}</small>
                            </span>
                          </TLink>
                        ))}
                      </div>
                      <div className="relative min-h-[300px] overflow-hidden rounded-[14px] bg-ink2">
                        {services.map((s, i) => (
                          <img key={s.id} src={s.cardImage} alt="" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ${preview === i ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"}`} />
                        ))}
                        <TLink to="/services" className="absolute inset-x-3.5 bottom-3.5 flex justify-between rounded-xl bg-[rgba(7,16,41,.8)] px-4 py-3.5 font-body text-sm font-semibold leading-none text-white no-underline backdrop-blur-lg">
                          All services <span>→</span>
                        </TLink>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={l.label}>
                    <TLink to={l.to} className={`${linkCls} ${l.active?.(pathname) ? "bg-white/10 !text-white" : ""}`}>{l.label}</TLink>
                  </li>
                )
              )}
            </ul>
          </nav>
          <TLink to="/#contact" className="hidden items-center gap-2.5 rounded-full bg-white px-5 py-3.5 font-body text-sm font-semibold leading-none text-ink no-underline transition-colors duration-300 hover:bg-signal-lit nav:inline-flex">
            <i className="h-[7px] w-[7px] animate-ping2 rounded-full bg-signal" />
            Talk to an engineer
          </TLink>
          <button type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile((v) => !v)} className="relative z-[95] grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/30 bg-transparent text-white nav:hidden">
            {mobile ? (
              <svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.6" /></svg>
            ) : (
              <svg width="18" height="12" viewBox="0 0 18 12"><path d="M0 1h18M0 6h18M6 11h12" stroke="currentColor" strokeWidth="1.6" /></svg>
            )}
          </button>
        </div>
      </header>

      {/* mobile menu */}
      <div aria-hidden={!mobile} style={{ clipPath: mobile ? "circle(160% at calc(100% - 44px) 43px)" : "circle(0 at calc(100% - 44px) 43px)" }} className={`fixed inset-0 z-[85] flex flex-col gap-1 overflow-auto bg-ink px-[clamp(18px,4vw,64px)] pb-10 pt-[110px] transition-[clip-path] duration-[800ms] ease-in-out-strong ${mobile ? "visible" : "invisible"}`}>
        {[["/", "Home"], ["/#about", "About"], ["/services", "Services"]].map(([to, t]) => (
          <TLink key={to} to={to} className="border-b border-line-d py-2 font-display text-[30px] font-bold leading-tight text-white no-underline stretch-118">{t}</TLink>
        ))}
        {services.map((s) => (
          <TLink key={s.id} to={s.path} className="py-1.5 pl-[18px] font-body text-base leading-[1.4] text-white/70 no-underline">{s.name}</TLink>
        ))}
        {[["/projects", "Projects"], ["/catalogue", "Supply catalogue"], ["/blog", "Insights"], ["/#industries", "Industries"], ["/#contact", "Contact"]].map(([to, t]) => (
          <TLink key={to} to={to} className="border-b border-line-d py-2 font-display text-[30px] font-bold leading-tight text-white no-underline stretch-118">{t}</TLink>
        ))}
        <TLink to="/#contact" className="btn btn-primary mt-6 self-start">Talk to an engineer <ArrowRight /></TLink>
      </div>
    </>
  );
}
