import { useState } from "react";
import { industries } from "../../data/industries";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Reveal from "../ui/Reveal";
import { finePointer } from "../../lib/gsap";

/** One row of expanding cards. Hover (mouse) or click/focus opens a card. */
function Row({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col gap-3 md:h-[440px] md:flex-row [&+&]:mt-3">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div
            key={it.title}
            onMouseEnter={() => finePointer() && setOpen(i)}
            className={`relative isolate h-[280px] min-w-0 cursor-pointer overflow-hidden rounded-[20px] transition-[flex] duration-[1000ms] ease-out md:h-auto ${on ? "md:flex-[3.4]" : "md:flex-1"}`}
          >
            <img src={it.image} alt={it.alt} loading="lazy" className={`absolute inset-0 -z-[2] h-full w-full object-cover transition-[transform,filter] duration-[1400ms] ease-out md:duration-[800ms] ${on ? "scale-[1.04]" : "md:brightness-[.65] md:grayscale-[.7]"}`} />
            <div className="absolute inset-0 -z-[1] bg-[linear-gradient(180deg,rgba(7,16,41,0)_30%,rgba(7,16,41,.92))]" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className={`font-mono text-xs font-medium leading-none tracking-[.12em] text-signal-lit ${on ? "" : "md:hidden"}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`mt-3 font-display font-extrabold leading-[1.05] stretch-115 ${on ? "whitespace-normal text-[clamp(22px,2.4vw,34px)] md:whitespace-nowrap" : "text-[clamp(22px,2.4vw,34px)] md:rotate-180 md:whitespace-nowrap md:text-[clamp(20px,1.8vw,26px)] md:[writing-mode:vertical-rl]"}`}>{it.title}</h3>
              <p className={`mt-3 max-w-[44ch] text-[15px] text-white/80 transition-[opacity,transform] duration-[600ms] ease-out ${on ? "translate-y-0 opacity-100 md:delay-[350ms]" : "md:max-h-0 md:translate-y-2.5 md:opacity-0"}`}>{it.text}</p>
            </div>
            <button type="button" aria-expanded={on} aria-label={it.title} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} className="absolute inset-0 z-[2] cursor-pointer rounded-[20px] border-0 bg-transparent focus-visible:outline-offset-[-4px]" />
          </div>
        );
      })}
    </div>
  );
}

export default function IndustriesSection() {
  return (
    <section className="sec bg-ink text-white" id="industries">
      <div className="wrap">
        <div className="mb-[60px] flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <Eyebrow tone="dark">Industries served</Eyebrow>
            <SplitText className="h-l mt-[22px] max-w-[14ch]">Built for plants that cannot stop.</SplitText>
          </div>
          <Reveal as="p" className="muted-d max-w-[38ch]">Specialised solutions for each sector&rsquo;s own challenges.</Reveal>
        </div>
        <div>
          {industries.map((row, i) => <Row key={i} items={row} />)}
        </div>
        <p className="mt-6 font-mono text-[13px] font-medium leading-[1.4] text-white/55">+ And many more. Ask us about your sector.</p>
      </div>
    </section>
  );
}
