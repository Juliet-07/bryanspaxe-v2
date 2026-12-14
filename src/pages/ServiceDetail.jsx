import { useEffect, useRef, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { services } from "../data/services";
import { projects } from "../data/projects";
import { catalogue } from "../data/catalogue";
import PageHero, { Crumb } from "../components/sections/PageHero";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import ParallaxImg from "../components/ui/ParallaxImg";
import Button from "../components/ui/Button";
import DownloadButton from "../components/ui/DownloadButton";
import TLink from "../components/ui/TLink";
import ProjectCard from "../components/sections/ProjectCard";
import CtaBand from "../components/sections/CtaBand";
import { ArrowRight } from "../components/ui/Icons";
import { usePageTitle } from "../hooks/usePageTitle";

const tick = "before:h-[18px] before:w-[18px] before:flex-none before:rounded-full before:bg-signal before:bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='8' viewBox='0 0 10 8'%3E%3Cpath d='M1 4l2.5 2.5L9 1' stroke='white' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\")] before:bg-center before:bg-no-repeat before:content-['']";

/** Left: sticky image that swaps as you scroll. Right: the sub-services. */
function SubServices({ service: s }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.k)), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [s]);
  return (
    <section className="sec" id="subs">
      <div className="wrap grid gap-[clamp(30px,6vw,100px)] lg:grid-cols-2">
        <div className="sticky top-[120px] hidden h-[min(560px,calc(100vh-160px))] self-start overflow-hidden rounded-3xl bg-ink2 lg:block">
          {s.subs.map((x, k) => (
            <img key={x.title} src={x.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${active === k ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
          ))}
          <span className="absolute bottom-5 left-5 rounded-full bg-[rgba(7,16,41,.8)] px-3.5 py-3 font-mono text-xs font-medium leading-none tracking-[.12em] text-white backdrop-blur-lg">
            {String(active + 1).padStart(2, "0")} / {String(s.subs.length).padStart(2, "0")} · {s.subs[active].title}
          </span>
        </div>
        <div>
          {s.subs.map((x, k) => (
            <article key={x.title} id={`sub${k}`} data-k={k} ref={(el) => (refs.current[k] = el)} className={`flex flex-col justify-center border-b border-line-l py-10 transition-opacity duration-[600ms] last:border-b-0 lg:min-h-[70vh] ${active === k ? "lg:opacity-100" : "lg:opacity-35"}`}>
              <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden"><img src={x.image} alt="" loading="lazy" className="h-full w-full object-cover" /></div>
              <span className="font-mono text-[13px] font-medium leading-none tracking-[.12em] text-royal">{s.no}.{k + 1}</span>
              <h2 className="mb-[18px] mt-4 text-[clamp(30px,3.4vw,48px)] font-extrabold">{x.title}</h2>
              <p className="max-w-[50ch] text-steel">{x.text}</p>
              <h4 className="mb-3.5 mt-[30px] font-mono text-xs font-medium uppercase leading-none tracking-[.14em]">{x.listTitle}</h4>
              <ul className="grid list-none border-t border-line-l">
                {x.list.map((li) => (
                  <li key={li} className={`flex items-center gap-3.5 border-b border-line-l py-[13px] text-[15.5px] ${tick}`}>{li}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductScope() {
  const dark = "rounded-[20px] p-7 text-white";
  return (
    <section className="sec bg-white">
      <div className="wrap">
        <div className="mb-[60px] flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <Eyebrow>Product scope</Eyebrow>
            <SplitText className="h-l mt-[22px] max-w-[14ch]">What we supply.</SplitText>
          </div>
          <div className="flex flex-wrap gap-3">
            <DownloadButton />
            <Button to="/catalogue" variant="line">Browse online</Button>
          </div>
        </div>
        <Reveal stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className={`${dark} bg-ink`}>
            <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.12em] text-signal-lit">Control systems</span>
            <h3 className="mb-3.5 mt-3 text-[22px] font-bold leading-[1.15] stretch-110">PLC · DCS · SIS · SCADA</h3>
            <ul className="grid list-none gap-2 text-[15px] text-white/70">
              {["Programmable logic controllers", "Distributed control systems", "Safety instrumented systems", "Supervisory control and data acquisition"].map((x) => <li key={x} className="flex gap-2.5 before:text-signal-lit before:content-['–']">{x}</li>)}
            </ul>
          </div>
          <div className={`${dark} bg-royal`}>
            <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.12em] text-[#C8CCFF]">Analysers</span>
            <h3 className="mb-3.5 mt-3 text-[22px] font-bold leading-[1.15] stretch-110">Gas · Dust · Flare</h3>
            <ul className="grid list-none gap-2 text-[15px] text-white/75">
              {["Gas analysers", "Dust analysers", "Flare meters"].map((x) => <li key={x} className="flex gap-2.5 before:content-['–']">{x}</li>)}
            </ul>
          </div>
          {catalogue.products.map((p) => (
            <div key={p.title} className="rounded-[20px] border border-line-l bg-white p-7">
              <img src={p.image} alt="" loading="lazy" className="mx-auto mb-[18px] h-[110px] w-auto" />
              <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.12em] text-royal">{p.kicker}</span>
              <h3 className="mb-3.5 mt-3 text-[22px] font-bold leading-[1.15] stretch-110">{p.title}</h3>
              <p className="text-[15px] text-steel">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default function ServiceDetail() {
  const { pathname } = useLocation();
  const s = services.find((x) => x.path === pathname);
  usePageTitle(s?.name);
  if (!s) return <Navigate to="/services" replace />;
  const next = services[(services.indexOf(s) + 1) % services.length];
  const related = projects.filter((p) => p.services.includes(s.id)).slice(0, 3);

  return (
    <>
      <PageHero>
        <div className="grid items-center gap-[clamp(30px,5vw,80px)] lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Crumb items={[["Home", "/"], ["Services", "/services"], [s.short]]} />
            <Reveal className="mb-2.5 font-display text-[clamp(90px,12vw,200px)] font-extrabold leading-[.8] text-transparent [-webkit-text-stroke:1px_rgba(140,150,255,.5)] stretch-125">{s.no}</Reveal>
            <SplitText as="h1" hero className="text-[clamp(42px,6vw,96px)] font-extrabold leading-[.95] tracking-[-.03em] stretch-118">{s.name}</SplitText>
            <Reveal as="p" className="mb-3 mt-[22px] max-w-[40ch] text-[clamp(18px,1.6vw,22px)] text-white">{s.tag}</Reveal>
            <Reveal as="p" className="muted-d max-w-[52ch]">{s.intro}</Reveal>
            <Reveal className="mt-[30px] flex flex-wrap gap-2">
              {s.subs.map((x, k) => (
                <a key={x.title} href={`#sub${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`sub${k}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }} className="rounded-full border border-line-d px-3.5 py-[11px] font-mono text-[13px] font-medium leading-none text-white no-underline transition-[background,border-color] duration-300 hover:border-signal-lit hover:bg-white/10">{x.title}</a>
              ))}
            </Reveal>
          </div>
          <Reveal className="relative h-[clamp(380px,40vw,560px)]">
            <div className="absolute inset-[0_22%_14%_0] overflow-hidden rounded-[20px] shadow-[0_30px_70px_rgba(0,0,0,.45)]"><ParallaxImg src={s.heroImages[0]} amount={0.1} className="-top-[10%] h-[120%]" /></div>
            <div className="absolute inset-[40%_0_0_46%] overflow-hidden rounded-[20px] border-[6px] border-ink shadow-[0_30px_70px_rgba(0,0,0,.45)]"><ParallaxImg src={s.heroImages[1]} amount={-0.12} className="-top-[10%] h-[120%]" /></div>
          </Reveal>
        </div>
      </PageHero>

      <SubServices service={s} />
      {s.showProducts && <ProductScope />}

      <section className="sec bg-ink text-white">
        <div className="wrap">
          <Eyebrow tone="dark">Why choose us</Eyebrow>
          <SplitText className="h-l mt-[22px] max-w-[18ch]">Why choose our {s.short.toLowerCase()} services</SplitText>
          <Reveal stagger className="mt-[50px] grid gap-3.5 sm:grid-cols-2 min-[1000px]:grid-cols-4">
            {s.why.map(([t, d], k) => (
              <div key={t} className="rounded-[20px] border border-line-d bg-white/[.03] p-7 transition-[background,transform] duration-500 ease-out hover:-translate-y-1.5 hover:bg-white/[.07]">
                <span className="font-display text-[44px] font-extrabold leading-none text-signal-lit stretch-125">0{k + 1}</span>
                <h3 className="mb-2.5 mt-[26px] text-xl font-bold leading-[1.2] stretch-110">{t}</h3>
                <p className="text-[15px] text-white/70">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-[30px]">
              <div>
                <Eyebrow>Related projects</Eyebrow>
                <h2 className="h-m mt-5">{s.short} in the field</h2>
              </div>
              <Button to="/projects" variant="line" arrow>All projects</Button>
            </div>
            <Reveal stagger className="mt-11 grid gap-6 md:grid-cols-3">
              {related.map((p) => <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} tone="light" />)}
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand title={<>Ready when <em className="not-italic text-signal-lit">you are.</em></>} text={s.cta} />

      <TLink to={next.path} data-cursor="Next" className="group relative isolate block overflow-hidden bg-ink text-white no-underline">
        <img src={next.cardImage} alt="" className="absolute inset-0 -z-[2] h-full w-full scale-110 object-cover opacity-30 transition-[opacity,transform] duration-[1600ms] ease-out group-hover:scale-100 group-hover:opacity-55" />
        <div className="absolute inset-0 -z-[1] bg-[linear-gradient(90deg,rgba(7,16,41,.95),rgba(7,16,41,.4))]" />
        <div className="wrap flex items-end justify-between gap-[30px] py-[110px]">
          <div>
            <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.14em] text-signal-lit">Next service · {next.no}</span>
            <h2 className="mt-[18px] text-[clamp(40px,6.4vw,104px)] font-extrabold leading-[.95] tracking-[-.035em] stretch-120">{next.name}</h2>
          </div>
          <span className="grid h-16 w-16 flex-none place-items-center rounded-full border border-white/35 transition-[background,transform] duration-[600ms] ease-out group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal min-[700px]:h-[110px] min-[700px]:w-[110px]"><ArrowRight /></span>
        </div>
      </TLink>
    </>
  );
}
