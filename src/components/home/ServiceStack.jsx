import { useRef } from "react";
import { services } from "../../data/services";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Reveal from "../ui/Reveal";
import TLink from "../ui/TLink";
import { ArrowRight } from "../ui/Icons";

// sticky offsets differ per card so the stack peeks (static strings so Tailwind keeps them)
const tops = ["lg:top-[110px]", "lg:top-[128px]", "lg:top-[146px]", "lg:top-[164px]"];

export default function ServiceStack() {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (reduceMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray(".scard", ref.current);
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          gsap.to(c, { scale: 0.9 + i * 0.015, filter: "brightness(.55)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true } });
        });
      });
    },
    { scope: ref }
  );
  return (
    <section className="sec bg-ink text-white" id="home-services">
      <div className="wrap">
        <div className="mb-[60px] flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <Eyebrow tone="dark">What we do</Eyebrow>
            <SplitText className="h-l mt-[22px] max-w-[14ch]">Four services. One accountable team.</SplitText>
          </div>
          <Reveal as="p" className="muted-d max-w-[40ch]">From the first feasibility study to the 2 a.m. emergency call-out, one team owns the whole lifecycle of your automation systems.</Reveal>
        </div>
        <div ref={ref} className="grid gap-[26px]">
          {services.map((s, i) => (
            <TLink
              key={s.id}
              to={s.path}
              data-cursor="Explore"
              className={`scard group relative grid origin-top grid-rows-[240px_1fr] overflow-hidden rounded-[26px] border border-line-d bg-ink2 text-white no-underline lg:sticky lg:h-[min(640px,calc(100vh-150px))] lg:min-h-[520px] lg:grid-cols-2 lg:grid-rows-1 ${tops[i]}`}
            >
              <div className="flex flex-col justify-between gap-6 p-[clamp(28px,4vw,56px)] lg:order-none">
                <div>
                  <span className="block font-display text-[clamp(80px,9vw,150px)] font-extrabold leading-[.8] text-transparent [-webkit-text-stroke:1px_rgba(140,150,255,.55)] stretch-125">{s.no}</span>
                  <h3 className="mb-3.5 mt-[18px] text-[clamp(30px,3.4vw,50px)] font-extrabold">{s.name}</h3>
                  <p className="max-w-[44ch] text-white/70">{s.tag}</p>
                  <ul className="mt-6 grid list-none gap-x-5 gap-y-2.5 sm:grid-cols-2">
                    {s.subs.map((x) => (
                      <li key={x.title} className="flex items-center gap-2.5 text-[14.5px] text-white/85 before:h-1.5 before:w-1.5 before:flex-none before:rotate-45 before:bg-signal-lit">{x.title}</li>
                    ))}
                  </ul>
                </div>
                <span className="inline-flex items-center gap-3.5 font-body text-[15px] font-semibold leading-none">
                  <i className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/30 transition-[background,border-color,transform] duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal"><ArrowRight /></i>
                  Explore {s.short.toLowerCase()}
                </span>
              </div>
              <div className="relative order-first overflow-hidden lg:order-none after:absolute after:inset-0 after:bg-[linear-gradient(0deg,#0B1838,transparent_50%)] lg:after:bg-[linear-gradient(90deg,#0B1838,transparent_30%)]">
                <img src={s.cardImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
              </div>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  );
}
