import { useMemo, useState } from "react";
import { projects, sectors } from "../data/projects";
import { services } from "../data/services";
import { gsap, ScrollTrigger, reduceMotion } from "../lib/gsap";
import PageHero, { Crumb } from "../components/sections/PageHero";
import Eyebrow from "../components/ui/Eyebrow";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import ProjectCard from "../components/sections/ProjectCard";
import FootprintMap from "../components/sections/FootprintMap";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

function Chip({ on, count, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`cursor-pointer rounded-full border px-4 py-3 font-mono text-[13px] font-medium leading-none transition-[background,color,border-color] duration-300 ${on ? "border-signal-lit bg-signal-lit text-ink" : "border-line-d bg-transparent text-white/80 hover:border-white hover:text-white"}`}>
      {children}
      <sup className="ml-1.5 opacity-60">{count}</sup>
    </button>
  );
}

export default function Projects() {
  usePageTitle("Projects");
  const [filter, setFilter] = useState({ kind: "all", value: "all" });
  const shown = useMemo(
    () =>
      projects.filter((p) => filter.kind === "all" || (filter.kind === "sector" ? p.sector === filter.value : p.services.includes(filter.value))),
    [filter]
  );
  const set = (kind, value) => {
    setFilter({ kind, value });
    if (!reduceMotion()) {
      requestAnimationFrame(() => {
        gsap.fromTo(".pgrid-card", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out", onComplete: () => ScrollTrigger.refresh() });
      });
    }
  };
  const isOn = (kind, value) => filter.kind === kind && filter.value === value;

  return (
    <>
      <PageHero>
        <Crumb items={[["Home", "/"], ["Projects"]]} />
        <Eyebrow tone="dark">Track record</Eyebrow>
        <SplitText as="h1" hero className="h-xl mt-[22px] max-w-[13ch]">Proven on live plants.</SplitText>
        <Reveal as="p" className="muted-d mt-[26px] max-w-[56ch] text-[19px]">
          {projects.length} recent projects across refineries, power plants, oil &amp; gas facilities and food processing, in Nigeria and Ghana.
        </Reveal>
        <Reveal className="mt-[34px] flex flex-wrap gap-2">
          <Chip on={filter.kind === "all"} count={projects.length} onClick={() => set("all", "all")}>All projects</Chip>
          {sectors.map((s) => (
            <Chip key={s} on={isOn("sector", s)} count={projects.filter((p) => p.sector === s).length} onClick={() => set("sector", s)}>{s}</Chip>
          ))}
          <span className="mx-1.5 w-px bg-line-d" />
          {services.map((s) => (
            <Chip key={s.id} on={isOn("service", s.id)} count={projects.filter((p) => p.services.includes(s.id)).length} onClick={() => set("service", s.id)}>{s.short}</Chip>
          ))}
        </Reveal>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} tone="light" long className="pgrid-card md:[&:nth-child(even)]:mt-[90px]" />
            ))}
          </div>
          {!shown.length && <p className="py-10 text-steel">No projects match this filter yet.</p>}
        </div>
      </section>

      <section className="sec bg-ink text-white">
        <div className="wrap">
          <FootprintMap
            intro={
              <>
                <Eyebrow tone="dark">Project footprint</Eyebrow>
                <SplitText className="h-m mt-[22px]">Where we have delivered.</SplitText>
              </>
            }
          />
        </div>
      </section>
      <CtaBand title={<>Your plant could be <em className="not-italic text-signal-lit">next.</em></>} />
    </>
  );
}
