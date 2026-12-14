import { projectPath } from "../../lib/routes";
import TLink from "../ui/TLink";
import { Pin } from "../ui/Icons";

/** Project teaser. `tone="dark"` for dark sections, `long` also shows the summary. */
export default function ProjectCard({ project: p, index, tone = "dark", long = false, className = "", ...rest }) {
  const dark = tone === "dark";
  return (
    <TLink to={projectPath(p)} data-cursor="View" className={`group flex flex-col gap-[18px] no-underline ${dark ? "text-white" : "text-ink"} ${className}`} {...rest}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
        <img src={p.images[0]} alt={p.title} draggable="false" loading="lazy" className="h-full w-full scale-[1.02] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]" />
        {p.location && (
          <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full bg-[rgba(7,16,41,.78)] px-3 py-2.5 font-mono text-xs leading-none text-white backdrop-blur-lg">
            <Pin className="text-signal-lit" />
            {p.location}
          </span>
        )}
        <span className="absolute bottom-2 right-4 font-display text-[72px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.75)] stretch-125">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div>
        <span className={`font-mono text-xs uppercase leading-[1.3] tracking-[.1em] ${dark ? "text-signal-lit" : "text-royal"}`}>
          {p.client}
          {p.site ? ` · ${p.site}` : ""}
        </span>
        <h3 className="mt-2 font-display text-[clamp(21px,1.8vw,26px)] font-bold leading-[1.15] stretch-110">{p.title}</h3>
        {long && <p className="mt-2 max-w-[52ch] text-[15px] text-steel">{p.summary}</p>}
      </div>
    </TLink>
  );
}
