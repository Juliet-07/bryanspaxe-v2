import { reasons } from "../../data/site";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Reveal from "../ui/Reveal";
import { ReasonIcon } from "../ui/Icons";
import OemGrid from "../sections/OemGrid";

export default function WhyUs() {
  return (
    <section className="sec" id="why">
      <div className="wrap grid items-start gap-[clamp(40px,6vw,100px)] lg:grid-cols-2">
        <div>
          <Eyebrow>Why Bryanspaxe</Eyebrow>
          <SplitText className="h-l mt-[22px] max-w-[12ch]">Your performance. Our priority.</SplitText>
          <Reveal className="mt-10 grid border-t border-line-l sm:grid-cols-2">
            {reasons.map((r, i) => (
              <div key={r.title} className={`border-b border-line-l py-7 sm:pr-6 ${i % 2 === 0 ? "sm:border-r" : "sm:pl-6"}`}>
                <span className="mb-4 block text-royal"><ReasonIcon name={r.icon} /></span>
                <h3 className="mb-2 text-[19px] font-bold leading-[1.2] stretch-108">{r.title}</h3>
                <p className="text-[15px] text-steel">{r.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal>
          <Eyebrow>OEMs we work with</Eyebrow>
          <OemGrid className="mt-7" />
          <p className="mt-4 text-sm text-steel">We also handle direct sourcing with other OEMs based on project needs.</p>
        </Reveal>
      </div>
    </section>
  );
}
