import { company } from "../../data/site";
import { services } from "../../data/services";
import TLink from "../ui/TLink";
import { LinkedIn } from "../ui/Icons";

const h4 = "mb-[18px] font-mono text-xs uppercase leading-none tracking-[.12em] text-white";
const a = "no-underline hover:text-signal-lit";

export default function Footer() {
  return (
    <footer className="bg-[#040A1C] pb-[30px] pt-20 text-[15px] text-white/60">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-10 border-b border-line-d pb-[50px] lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="col-span-2 lg:col-span-1">
            <img src="/images/brand/bryanspaxe-lockup-white.png" alt={company.name} className="mb-5 h-11 w-auto" />
            <p className="max-w-[34ch]">{company.tagline}</p>
            <div className="mt-5 flex gap-2.5">
              <a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="Bryanspaxe on LinkedIn" className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line-d transition-colors duration-300 hover:bg-royal hover:text-white">
                <LinkedIn />
              </a>
            </div>
          </div>
          <div>
            <h4 className={h4}>Services</h4>
            <ul className="grid list-none gap-2.5">
              {services.map((s) => (
                <li key={s.id}><TLink to={s.path} className={a}>{s.name}</TLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={h4}>Company</h4>
            <ul className="grid list-none gap-2.5">
              {[["/#about", "About us"], ["/projects", "Projects"], ["/catalogue", "Supply catalogue"], ["/blog", "Insights"], ["/#industries", "Industries"], ["/#contact", "Contact"]].map(([to, t]) => (
                <li key={to}><TLink to={to} className={a}>{t}</TLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={h4}>Contact</h4>
            <ul className="grid list-none gap-2.5">
              {company.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className={a}>{p}</a></li>
              ))}
              <li><a href={`mailto:${company.emails.general}`} className={a}>{company.emails.general}</a></li>
              <li><a href={`mailto:${company.emails.sales}`} className={a}>{company.emails.sales}</a></li>
              <li>{company.addressShort}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-5 pt-[26px] text-[13px]">
          <span>© {new Date().getFullYear()} {company.name} · {company.rc}</span>
          <span>Terms of Use · Privacy Policy</span>
        </div>
        <div className="mt-[50px]" aria-hidden="true">
          <svg viewBox="0 0 1000 130" className="block h-auto w-full">
            <text x="0" y="122" textLength="1000" lengthAdjust="spacingAndGlyphs" className="fill-none stroke-[rgba(140,160,255,.25)] font-display text-[150px] font-black stretch-125" strokeWidth="1">BRYANSPAXE</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
