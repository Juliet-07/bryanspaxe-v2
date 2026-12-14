import { useRef } from "react";
import { stats } from "../../data/site";
import { clients } from "../../data/clients";
import { ScrollTrigger, useGSAP, reduceMotion } from "../../lib/gsap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import CountUp from "../ui/CountUp";
import ParallaxImg from "../ui/ParallaxImg";
import TLink from "../ui/TLink";
import { split } from "../ui/SplitText";

/** The "who we are" statement fills in word by word as you scroll. */
function Statement() {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (reduceMotion()) return;
      const words = [...ref.current.querySelectorAll(".sw")];
      words.forEach((w) => w.classList.add("dim"));
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 80%",
        end: "bottom 40%",
        scrub: true,
        onUpdate: (s) => words.forEach((w, i) => w.classList.toggle("dim", i / words.length > s.progress)),
      });
    },
    { scope: ref }
  );
  return (
    <p ref={ref} className="scrub mt-7 max-w-[23ch] font-display text-[clamp(28px,3.8vw,58px)] font-semibold leading-[1.1] tracking-[-.025em] stretch-108">
      {split(
        <>
          A premier provider of <span className="text-royal">process and industrial automation services</span>, delivering quality procurement of instrumentation and engineering spares across sectors, and the expertise to keep them performing.
        </>.props.children
      )}
    </p>
  );
}

export default function Intro() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <Eyebrow>Who we are</Eyebrow>
        <Statement />
        <div className="mt-[clamp(50px,7vw,100px)] grid items-end gap-7 lg:grid-cols-12">
          <Reveal as="figure" className="relative aspect-[16/10] overflow-hidden rounded-[22px] lg:col-span-7">
            <ParallaxImg src="/images/home/control-room.jpg" alt="Engineer monitoring process control screens" amount={0.12} className="-top-[12%] h-[125%]" />
          </Reveal>
          <Reveal className="grid gap-[22px] lg:col-span-5">
            <p className="muted">From startup to industry leader, driven by excellence, creativity and customer satisfaction. Our focus on quality, innovation and customer satisfaction means we deliver products and services that improve our clients&rsquo; efficiency and productivity.</p>
            <p className="muted"><b className="text-ink">Our mission:</b> to empower enterprises with dependable spare components and state-of-the-art engineering solutions, and to be the ally our clients depend on to meet their operational objectives.</p>
            <TLink to="/projects" className="link text-royal">See our track record →</TLink>
          </Reveal>
        </div>
        <Reveal stagger className="mt-[clamp(60px,8vw,110px)] grid grid-cols-2 border-t border-line-l lg:grid-cols-4">
          {stats.map((s, i) => {
            const value = s.key === "clients" ? clients.length : s.value;
            return (
              <div key={s.label} className={`pr-6 pt-[30px] ${i > 0 ? "lg:border-l lg:border-line-l lg:pl-7" : ""} ${i % 2 === 1 ? "border-l border-line-l pl-7" : ""} ${i >= 2 ? "mt-6 border-t border-line-l lg:mt-0 lg:border-t-0" : ""}`}>
                <span className="flex items-start font-display text-[clamp(56px,6vw,96px)] font-extrabold leading-none tracking-[-.04em] tabular-nums stretch-125">
                  <CountUp to={value} />
                  {s.suffix && <sup className="ml-1 mt-[.15em] text-[.4em] text-signal">{s.suffix}</sup>}
                </span>
                <p className="mt-2.5 max-w-[20ch] text-[15px] text-steel">{s.label}</p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
