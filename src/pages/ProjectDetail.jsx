import { Navigate, useParams } from "react-router-dom";
import { projects, projectById, placeOf } from "../data/projects";
import { serviceById } from "../data/services";
import { projectPath } from "../lib/routes";
import { useLightbox } from "../context/LightboxProvider";
import { Crumb } from "../components/sections/PageHero";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import ParallaxImg from "../components/ui/ParallaxImg";
import TLink from "../components/ui/TLink";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

function Gallery({ project: p }) {
  const lb = useLightbox();
  const list = p.images.map((src, i) => ({
    src,
    alt: `${p.client} project photo ${i + 1}`,
    caption: p.client,
  }));
  const n = list.length;
  return (
    <div className={`mt-10 grid grid-cols-12 gap-4`}>
      {list.map((g, k) => {
        // first photo is large, the rest tile beneath; two photos sit side by side
        const span =
          n === 2
            ? "col-span-12 sm:col-span-6"
            : k === 0
              ? "col-span-12 sm:col-span-8 sm:row-span-2"
              : k < 3
                ? "col-span-12 sm:col-span-4"
                : n === 4
                  ? "col-span-12"
                  : "col-span-12 sm:col-span-4";
        return (
          <button
            key={g.src}
            type="button"
            data-cursor="Zoom"
            onClick={() => lb.open(list, k)}
            aria-label={`View photo ${k + 1} of ${n}`}
            className={`group relative cursor-zoom-in overflow-hidden rounded-[18px] focus-visible:outline-royal ${span} ${k === 0 && n > 2 ? "aspect-[4/3] sm:aspect-auto" : n === 4 && k === 3 ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/3]"}`}
          >
            <img
              src={g.src}
              alt={g.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            />
          </button>
        );
      })}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projectById[slug];
  usePageTitle(p?.client);
  if (!p) return <Navigate to="/projects" replace />;
  const i = projects.indexOf(p);
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <section className="relative isolate h-[min(86vh,860px)] min-h-[560px] overflow-hidden bg-ink text-white after:absolute after:inset-0 after:-z-[1] after:bg-[linear-gradient(180deg,rgba(7,16,41,.6),rgba(7,16,41,.15)_35%,rgba(7,16,41,.92))]">
        <ParallaxImg
          src={p.images[0]}
          amount={0.18}
          className="-z-[2] h-[115%]"
          style={{ inset: 0, objectPosition: p.heroFocus || "50% 50%" }}
        />
        <div className="wrap flex h-full flex-col justify-end pb-[60px]">
          <Crumb
            items={[["Home", "/"], ["Projects", "/projects"], [p.client]]}
            className="mb-auto pt-[130px]"
          />
          <span className="font-mono text-[13px] font-medium uppercase leading-[1.3] tracking-[.12em] text-signal-lit">
            {p.client}
            {p.site ? ` · ${p.site}` : ""}
          </span>
          <SplitText
            as="h1"
            hero
            className="mt-[18px] max-w-[16ch] text-[clamp(40px,6vw,96px)] font-extrabold leading-[.95] tracking-[-.03em] stretch-118"
          >
            {p.title}
          </SplitText>
          <Reveal className="mt-11 grid grid-cols-2 border-t border-white/20 md:grid-cols-4">
            {[
              ["Location", placeOf(p)],
              ["Sector", p.sector],
              ["Services", p.services.map((id) => serviceById[id])],
              ["Client", p.client],
            ].map(([k, v], x) => (
              <div
                key={k}
                className={`pr-5 pt-5 ${x > 0 ? "md:border-l md:border-white/20 md:pl-5" : ""} ${x === 1 ? "border-l border-white/20 pl-5" : ""} ${x === 3 ? "border-l border-white/20 pl-5" : ""} ${x >= 2 ? "mt-4 border-t border-white/20 md:mt-0 md:border-t-0" : ""}`}
              >
                <small className="mb-2.5 block font-mono text-[11px] uppercase leading-none tracking-[.12em] text-white/55">
                  {k}
                </small>
                {Array.isArray(v) ? (
                  v.map((s, j) => (
                    <span key={s.id}>
                      {j > 0 && ", "}
                      <TLink
                        to={s.path}
                        className="text-[15px] text-white no-underline hover:text-signal-lit"
                      >
                        {s.short}
                      </TLink>
                    </span>
                  ))
                ) : (
                  <span className="text-[15px]">{v}</span>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid gap-[clamp(40px,6vw,100px)] lg:grid-cols-[7fr_5fr]">
          <div>
            <Eyebrow>The project</Eyebrow>
            <Reveal
              as="p"
              className="mt-[22px] font-display text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.35] tracking-[-.01em] stretch-104"
            >
              {p.summary}
            </Reveal>
            {p.outcomes?.length > 0 && (
              <Reveal stagger className="mt-[34px] flex flex-wrap gap-3">
                {p.outcomes.map((o) => (
                  <span
                    key={o}
                    className="inline-flex items-center gap-2.5 rounded-[14px] bg-signal/10 px-[18px] py-3.5 font-body text-[15px] font-semibold leading-none text-[#056B07] before:h-2 before:w-2 before:rounded-full before:bg-signal"
                  >
                    {o}
                  </span>
                ))}
              </Reveal>
            )}
          </div>
          <Reveal
            as="aside"
            className="self-start rounded-[22px] border border-line-l bg-white p-[30px]"
          >
            <h3 className="mb-4 font-mono text-xs font-medium uppercase leading-none tracking-[.14em] text-royal">
              Scope of work
            </h3>
            <ul className="list-none border-t border-line-l">
              {p.scope.map((x) => (
                <li
                  key={x}
                  className="flex gap-3 border-b border-line-l py-[13px] text-[15.5px] before:mt-[9px] before:h-1.5 before:w-1.5 before:flex-none before:rotate-45 before:bg-signal before:content-['']"
                >
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.services.map((id) => (
                <TLink
                  key={id}
                  to={serviceById[id].path}
                  className="rounded-full border border-line-l bg-paper px-3 py-2.5 font-mono text-xs font-medium leading-none text-ink no-underline hover:border-royal hover:text-royal"
                >
                  {serviceById[id].name} →
                </TLink>
              ))}
            </div>
          </Reveal>
        </div>
        {/* a project with a single photo has no gallery (the hero already shows it) */}
        {p.images.length > 1 && (
          <div className="wrap">
            <Gallery project={p} />
          </div>
        )}
      </section>

      <nav
        aria-label="More projects"
        className="grid border-t border-line-d md:grid-cols-2"
      >
        {[
          [prev, "← Previous project", ""],
          [
            next,
            "Next project →",
            "md:border-l md:border-line-d md:text-right",
          ],
        ].map(([x, label, cls], k) => (
          <TLink
            key={k}
            to={projectPath(x)}
            className={`group relative isolate block overflow-hidden bg-ink px-[clamp(18px,4vw,64px)] py-[70px] text-white no-underline ${k === 1 ? "border-t border-line-d md:border-t-0" : ""} ${cls}`}
          >
            <img
              src={x.images[0]}
              alt=""
              className="absolute inset-0 -z-[2] h-full w-full scale-110 object-cover opacity-0 transition-[opacity,transform] duration-[1400ms] ease-out group-hover:scale-100 group-hover:opacity-40"
            />
            <div className="absolute inset-0 -z-[1] bg-[rgba(7,16,41,.55)]" />
            <small className="font-mono text-xs font-medium uppercase leading-none tracking-[.14em] text-signal-lit">
              {label}
            </small>
            <h3 className="mt-3.5 text-[clamp(22px,2.6vw,38px)] font-extrabold">
              {x.title}
            </h3>
          </TLink>
        ))}
      </nav>
      <CtaBand
        title={
          <>
            Have a similar{" "}
            <em className="not-italic text-signal-lit">challenge?</em>
          </>
        }
      />
    </>
  );
}
