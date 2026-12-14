import { useRef } from "react";
import { projects } from "../../data/projects";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Button from "../ui/Button";
import ProjectCard from "../sections/ProjectCard";

/** Projects scroll sideways while the section is pinned (desktop); a swipeable strip on smaller screens. */
export default function ProjectsRail() {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useGSAP(
    () => {
      if (reduceMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
        gsap.to(track.current, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (s) => (bar.current.style.transform = `scaleX(${s.progress})`),
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="projects-rail" className="relative overflow-hidden bg-ink text-white">
      <div className="flex flex-col justify-center gap-10 py-[90px] lg:h-screen lg:pb-10 lg:pt-[110px]">
        <div className="wrap flex flex-col items-start justify-between gap-[30px] lg:flex-row lg:items-end">
          <div>
            <Eyebrow tone="dark">Track record</Eyebrow>
            <SplitText className="h-l mt-[22px] max-w-[15ch]">Proven on live plants in Nigeria and Ghana.</SplitText>
          </div>
          <Button to="/projects" variant="ghost" arrow>All projects</Button>
        </div>
        <div ref={track} className="flex gap-7 overflow-x-auto px-[clamp(18px,4vw,64px)] pb-2.5 [scrollbar-width:none] snap-x snap-mandatory lg:snap-none lg:overflow-visible lg:will-change-transform lg:pl-[max(clamp(18px,4vw,64px),calc((100vw-1360px)/2+clamp(18px,4vw,64px)))] [&::-webkit-scrollbar]:hidden">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} className="w-[80vw] flex-none snap-start sm:w-[clamp(300px,34vw,520px)]" />
          ))}
        </div>
        <div className="wrap hidden lg:block">
          <div className="h-0.5 overflow-hidden rounded-sm bg-line-d">
            <i ref={bar} className="block h-full origin-left scale-x-0 bg-signal-lit" />
          </div>
        </div>
      </div>
    </section>
  );
}
