import { useRef } from "react";
import { catalogue } from "../../data/catalogue";
import { finePointer } from "../../lib/gsap";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import DownloadButton from "../ui/DownloadButton";
import TLink from "../ui/TLink";

export const Chip = ({ children }) => (
  <span className="rounded-full border border-line-l bg-white px-3.5 py-[11px] font-mono text-[13px] font-medium leading-none text-ink">{children}</span>
);

export default function CatalogueFeature() {
  const stack = useRef(null);
  const tilt = (e) => {
    if (!finePointer()) return;
    const b = e.currentTarget.getBoundingClientRect();
    stack.current.style.transform = `rotateY(${((e.clientX - b.left) / b.width - 0.5) * 18}deg) rotateX(${-((e.clientY - b.top) / b.height - 0.5) * 14}deg)`;
  };
  const imgBase = "absolute inset-0 h-full w-full rounded-md object-cover shadow-[0_30px_60px_rgba(7,16,41,.28),0_2px_6px_rgba(7,16,41,.2)] transition-transform duration-[900ms] ease-out";
  return (
    <section className="sec bg-white" id="supply">
      <div className="wrap grid items-center gap-[clamp(40px,6vw,100px)] lg:grid-cols-2">
        <div>
          <Eyebrow>Supply catalogue</Eyebrow>
          <SplitText className="h-l mt-[22px] max-w-[13ch]">The parts your plant runs on.</SplitText>
          <Reveal as="p" className="muted mt-[22px] max-w-[48ch]">Electrical, instrumentation &amp; controls and mechanical supplies from leading OEMs, available for quick and reliable delivery whenever your operation needs them.</Reveal>
          <Reveal className="mb-[34px] mt-[26px] flex flex-wrap gap-2">
            {catalogue.chips.map((c) => <Chip key={c}>{c}</Chip>)}
          </Reveal>
          <Reveal className="flex flex-wrap items-center gap-3">
            <DownloadButton />
            <Button to="/catalogue" variant="line">Browse online</Button>
          </Reveal>
          <p className="mt-[18px] font-mono text-xs font-medium leading-none tracking-[.06em] text-steel">{catalogue.sizeLabel}</p>
        </div>
        <TLink
          to="/catalogue"
          data-cursor="Open"
          aria-label="Open the supply catalogue"
          onPointerMove={tilt}
          onPointerLeave={() => stack.current && (stack.current.style.transform = "")}
          className="group relative grid h-[clamp(420px,46vw,620px)] place-items-center [perspective:1600px]"
        >
          <span className="absolute right-[4%] top-[8%] z-[5] grid h-[104px] w-[104px] rotate-12 place-items-center rounded-full bg-signal text-center font-display text-[13px] font-bold uppercase leading-[1.1] tracking-[.04em] text-white shadow-[0_14px_30px_rgba(1,160,3,.35)] stretch-115">
            Supply<br />catalogue
          </span>
          <span ref={stack} className="relative aspect-[419/595] w-[min(80%,400px)] transition-transform duration-200 ease-linear [transform-style:preserve-3d]">
            <img src={catalogue.pages[2]} alt="" className={`${imgBase} [transform:translate3d(-14%,4%,-60px)_rotate(-8deg)] group-hover:[transform:translate3d(-46%,6%,-60px)_rotate(-14deg)]`} />
            <img src={catalogue.pages[1]} alt="" className={`${imgBase} [transform:translate3d(14%,3%,-30px)_rotate(7deg)] group-hover:[transform:translate3d(46%,4%,-30px)_rotate(12deg)]`} />
            <img src={catalogue.pages[0]} alt="Bryanspaxe supply catalogue cover" className={`${imgBase} group-hover:[transform:translate3d(0,-3%,30px)]`} />
          </span>
        </TLink>
      </div>
    </section>
  );
}
