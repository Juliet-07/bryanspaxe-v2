import { clients } from "../../data/clients";

// Edit src/data/clients.js to add or remove logos; the strip scrolls forever by repeating the list twice.
function Row({ hidden = false }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex flex-none items-center gap-20 pr-20">
      {clients.map((c) =>
        c.logo ? (
          <img key={c.name} src={c.logo} alt={hidden ? "" : c.name} style={{ height: c.h }} className="w-auto max-w-[170px] object-contain opacity-60 grayscale transition-[filter,opacity] duration-[400ms] hover:opacity-100 hover:grayscale-0" />
        ) : (
          <span key={c.name} className="whitespace-nowrap font-display text-[30px] font-extrabold leading-none text-[#8C93A6] stretch-118">{c.text}</span>
        )
      )}
    </div>
  );
}

export default function ClientLogos() {
  return (
    <section aria-label="Clients" className="border-y border-line-l bg-white py-11">
      <p className="mb-7 text-center font-mono text-xs font-medium uppercase leading-none tracking-[.14em] text-steel">Trusted by industry leaders</p>
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-slide group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
