import { oems } from "../../data/oems";

/** OEM logo tiles. `wide` shows all nine in one row on large screens (catalogue page). */
export default function OemGrid({ wide = false, className = "" }) {
  return (
    <div className={`grid gap-3 ${wide ? "grid-cols-3 min-[1000px]:grid-cols-9" : "grid-cols-2 sm:grid-cols-3"} ${className}`}>
      {oems.map((o) => (
        <div
          key={o.name}
          title={o.name}
          className={`grid h-[110px] place-items-center rounded-2xl border border-line-l bg-white py-5 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-[5px] hover:shadow-[0_20px_40px_rgba(8,48,109,.12)] ${wide ? "px-3" : "px-6"}`}
        >
          {o.logo ? (
            <img src={o.logo} alt={o.name} loading="lazy" className="max-h-[50px] w-auto max-w-full object-contain" />
          ) : (
            <span className={`font-sans font-bold leading-none tracking-[.02em] text-[#009999] ${wide ? "text-[clamp(14px,1.3vw,20px)]" : "text-[28px]"}`}>{o.text}</span>
          )}
        </div>
      ))}
    </div>
  );
}
