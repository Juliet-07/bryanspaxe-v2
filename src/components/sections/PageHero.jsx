import { Fragment } from "react";
import TLink from "../ui/TLink";

/** Breadcrumb trail: items are [label, to] pairs, the last one is the current page (no link). */
export function Crumb({ items, className = "" }) {
  return (
    <div className={`mb-7 flex items-center gap-2.5 font-mono text-xs font-medium uppercase leading-none tracking-[.1em] text-white/55 ${className}`}>
      {items.map(([label, to], i) => (
        <Fragment key={label}>
          {i > 0 && <span>/</span>}
          {to ? <TLink to={to} className="text-white/75 no-underline hover:text-signal-lit">{label}</TLink> : <span>{label}</span>}
        </Fragment>
      ))}
    </div>
  );
}

/** Dark intro band used at the top of inner pages. */
export default function PageHero({ className = "", children }) {
  return (
    <section className={`relative isolate overflow-hidden bg-ink pb-[90px] pt-[180px] text-white before:absolute before:inset-0 before:-z-[1] before:bg-[linear-gradient(theme(colors.line-d)_1px,transparent_1px),linear-gradient(90deg,theme(colors.line-d)_1px,transparent_1px)] before:bg-[length:64px_64px] before:[mask-image:radial-gradient(60%_70%_at_80%_30%,#000,transparent)] ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}
