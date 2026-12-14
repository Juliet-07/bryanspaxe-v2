import { useRef } from "react";
import { services } from "../data/services";
import { lifecycle } from "../data/site";
import { ScrollTrigger, useGSAP, reduceMotion } from "../lib/gsap";
import PageHero, { Crumb } from "../components/sections/PageHero";
import Eyebrow from "../components/ui/Eyebrow";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import TLink from "../components/ui/TLink";
import { ArrowRight } from "../components/ui/Icons";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

/** The seven lifecycle stages light up as the line fills while you scroll. */
function Rail() {
  const ref = useRef(null);
  const steps = useRef([]);
  const line = useRef(null);
  useGSAP(
    () => {
      if (reduceMotion()) return;
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 80%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (s) => {
          line.current.style.setProperty("--p", s.progress);
          steps.current.forEach((el, i) => el?.classList.toggle("lit", s.progress >= i / (lifecycle.length - 1) - 0.001));
        },
      });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className="relative mt-[70px] grid gap-0 min-[980px]:grid-cols-7 min-[980px]:gap-[18px]">
      <span className="absolute bottom-3.5 left-[13px] top-3.5 w-0.5 bg-line-l min-[980px]:bottom-auto min-[980px]:left-3.5 min-[980px]:right-3.5 min-[980px]:top-[13px] min-[980px]:h-0.5 min-[980px]:w-auto" />
      <span ref={line} style={{ "--p": 0 }} className="absolute bottom-3.5 left-[13px] top-3.5 w-0.5 origin-top scale-y-[var(--p)] bg-gradient-to-b from-royal to-signal min-[980px]:bottom-auto min-[980px]:left-3.5 min-[980px]:right-3.5 min-[980px]:top-[13px] min-[980px]:h-0.5 min-[980px]:w-auto min-[980px]:origin-left min-[980px]:scale-x-[var(--p)] min-[980px]:scale-y-100 min-[980px]:bg-gradient-to-r" />
      {lifecycle.map(([t, d], i) => (
        <div key={t} ref={(el) => (steps.current[i] = el)} className="group/step relative pb-[34px] pl-[54px] min-[980px]:pb-0 min-[980px]:pl-0 min-[980px]:pt-[52px]">
          <span className="absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full border-2 border-line-l bg-paper transition-colors duration-[400ms] after:h-2 after:w-2 after:rounded-full after:bg-line-l after:transition-colors after:duration-[400ms] group-[.lit]/step:border-signal group-[.lit]/step:after:bg-signal" />
          <span className="font-mono text-[11px] uppercase leading-none tracking-[.12em] text-steel">Stage {String(i + 1).padStart(2, "0")}</span>
          <h3 className="mb-2 mt-2.5 text-[19px] font-bold leading-[1.15] stretch-108">{t}</h3>
          <p className="text-sm leading-normal text-steel">{d}</p>
        </div>
      ))}
    </div>
  );
}

export default function Services() {
  usePageTitle("Services");
  return (
    <>
      <PageHero>
        <Crumb items={[["Home", "/"], ["Services"]]} />
        <Eyebrow tone="dark">What we do</Eyebrow>
        <SplitText as="h1" hero className="h-xl mt-[22px] max-w-[12ch]">End-to-end engineering services.</SplitText>
        <Reveal as="p" className="muted-d mt-[26px] max-w-[56ch] text-[19px]">Procurement, installation, commissioning and maintenance of process and industrial automation systems, delivered by one accountable team.</Reveal>
      </PageHero>
      <section className="sec bg-white">
        <div className="wrap">
          {services.map((s) => (
            <Reveal key={s.id}>
              <TLink to={s.path} data-cursor="Explore" className="group relative grid grid-cols-[50px_1fr_50px] items-center gap-[30px] border-b border-line-l py-[34px] text-ink no-underline first:border-t md:grid-cols-[90px_1fr_1fr_60px]">
                <span className="font-mono text-sm leading-none text-royal">{s.no}</span>
                <h2 className="text-[clamp(28px,3.2vw,46px)] font-extrabold transition-transform duration-[600ms] ease-out group-hover:translate-x-3.5">{s.name}</h2>
                <p className="hidden text-steel md:block">{s.tag}</p>
                <span className="grid h-14 w-14 place-items-center rounded-full border border-line-l transition-[background,color,transform] duration-500 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-white"><ArrowRight /></span>
                <span className="pointer-events-none absolute right-[12%] top-1/2 z-[3] hidden aspect-[4/3] w-[260px] -translate-y-1/2 scale-[.85] -rotate-[4deg] overflow-hidden rounded-[14px] opacity-0 shadow-[0_30px_60px_rgba(7,16,41,.3)] transition-[opacity,transform] duration-[600ms] ease-out group-hover:-rotate-2 group-hover:scale-100 group-hover:opacity-100 md:block">
                  <img src={s.cardImage} alt="" className="h-full w-full object-cover" />
                </span>
              </TLink>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Eyebrow>How we work</Eyebrow>
          <SplitText className="h-l mb-[18px] mt-[22px] max-w-[18ch]">One partner from concept to commissioning, and long after.</SplitText>
          <p className="muted max-w-[52ch]">Each stage hands over cleanly to the next because the same team owns all of them.</p>
          <Rail />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
