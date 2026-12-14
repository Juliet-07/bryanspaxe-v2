import { useEffect, useRef, useState } from "react";
import { heroReel } from "../../data/hero";
import { projectById } from "../../data/projects";
import { projectPath } from "../../lib/routes";
import { gsap, useGSAP, reduceMotion } from "../../lib/gsap";
import { useApp } from "../../context/AppProvider";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Button from "../ui/Button";
import TLink from "../ui/TLink";

const { shots, duration } = heroReel;

export default function Hero() {
  const root = useRef(null);
  const video = useRef(null);
  const segs = useRef([]);
  const [shot, setShot] = useState(0);
  const { loaded, enterDelay } = useApp();

  // caption + progress segments follow the video clock
  useEffect(() => {
    const v = video.current;
    v.muted = true;
    v.play?.().catch(() => {});
    if (reduceMotion()) v.pause();
    let raf, last = -1;
    const tick = () => {
      const t = v.currentTime;
      let k = 0;
      shots.forEach((s, i) => {
        if (t >= s.at) k = i;
      });
      const end = shots[k + 1]?.at ?? duration;
      segs.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${i < k ? 1 : i > k ? 0 : Math.min(1, (t - shots[k].at) / (end - shots[k].at))})`;
      });
      if (k !== last) {
        last = k;
        setShot(k);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  useGSAP(
    () => {
      if (reduceMotion()) return;
      if (!loaded) {
        gsap.set(".hero-fade, .hero-bar", { opacity: 0 });
        return;
      }
      const d = enterDelay.current;
      gsap.from(".hero-fade", { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, delay: d + 0.45 });
      gsap.from(".hero-bar", { opacity: 0, y: 20, duration: 1, delay: d + 0.8 });
      gsap.fromTo("video", { scale: 1.25 }, { scale: 1.12, duration: 2.6, ease: "power3.out", delay: Math.max(0, d - 0.4) });
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-in", { yPercent: -28, opacity: 0, ease: "none", scrollTrigger: st });
      gsap.to(".hero-vid", { yPercent: 22, ease: "none", scrollTrigger: st });
    },
    { scope: root, dependencies: [loaded], revertOnUpdate: true }
  );

  const cur = shots[shot];
  const fade = "hero-fade";
  return (
    <section ref={root} id="top-hero" className="relative isolate h-svh max-h-[1000px] min-h-[640px] overflow-hidden bg-ink text-white before:absolute before:inset-0 before:-z-[2] before:bg-[linear-gradient(90deg,rgba(7,16,41,.92)_0%,rgba(7,16,41,.55)_45%,rgba(7,16,41,.15)_75%),linear-gradient(180deg,rgba(7,16,41,.55),transparent_30%,transparent_60%,rgba(7,16,41,.95))] after:pointer-events-none after:absolute after:inset-0 after:-z-[1] after:bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] after:bg-[length:64px_64px]">
      <div className="hero-vid absolute inset-0 -z-[3] overflow-hidden">
        <video ref={video} className="h-full w-full scale-[1.12] object-cover" autoPlay muted loop playsInline preload="auto" poster={heroReel.poster}>
          <source src={heroReel.video} type="video/mp4" />
        </video>
      </div>
      <div className="hero-in absolute inset-0 flex flex-col justify-end pb-[150px] md:pb-[clamp(110px,14vh,150px)]">
        <div className="wrap">
          <Eyebrow tone="dark" className={`${fade} !text-white/80`}>Process &amp; industrial automation · Lagos, Nigeria</Eyebrow>
          <SplitText as="h1" hero className="h-xl mb-[26px] mt-[22px]">
            Keeping industry <span className="outline-text">in control.</span>
          </SplitText>
          <p className={`${fade} max-w-[54ch] text-[clamp(17px,1.4vw,20px)] text-white/80`}>
            Pioneering industry transformation with cutting-edge automation solutions. Bryanspaxe procures, installs, commissions and maintains the instrumentation and control systems that oil &amp; gas, power, manufacturing and water plants run on.
          </p>
          <div className={`${fade} mt-[34px] flex flex-wrap gap-3.5`}>
            <Button to="/services" arrow>Explore our services</Button>
            <Button to="/projects" variant="ghost">View our projects</Button>
          </div>
        </div>
      </div>
      <div className="hero-bar absolute inset-x-0 bottom-0 border-t border-white/[.14] bg-[linear-gradient(0deg,rgba(7,16,41,.6),transparent)]">
        <div className="wrap grid items-center gap-2.5 py-3.5 md:h-[78px] md:grid-cols-[1fr_auto_auto] md:gap-[30px] md:py-0">
          <TLink to={projectPath(projectById[cur.project])} className="flex min-w-0 items-center gap-3.5 font-mono text-[13px] leading-[1.3] tracking-[.04em] text-white/75 no-underline">
            <i className="h-2 w-2 flex-none animate-blink rounded-full bg-[#FF4D4D]" />
            <span className="overflow-hidden text-ellipsis whitespace-nowrap">
              <b className="font-medium text-white">{cur.title}</b> · {cur.place}
            </span>
          </TLink>
          <div aria-hidden="true" className="flex w-full gap-1.5 md:w-[220px]">
            {shots.map((s, i) => (
              <i key={i} className="relative h-0.5 flex-1 overflow-hidden rounded-sm bg-white/20">
                <b ref={(el) => (segs.current[i] = el)} className="absolute inset-0 origin-left scale-x-0 bg-white" />
              </i>
            ))}
          </div>
          <span className="hidden items-center gap-3 font-mono text-[11px] uppercase leading-none tracking-[.2em] text-white/60 md:flex">
            <i className="relative h-[34px] w-px overflow-hidden bg-white/25 after:absolute after:inset-0 after:animate-drip after:bg-white" />
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
