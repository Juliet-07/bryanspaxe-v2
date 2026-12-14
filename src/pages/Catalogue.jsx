import { catalogue } from "../data/catalogue";
import PageHero, { Crumb } from "../components/sections/PageHero";
import Eyebrow from "../components/ui/Eyebrow";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import DownloadButton from "../components/ui/DownloadButton";
import Flipbook from "../components/catalogue/Flipbook";
import OemGrid from "../components/sections/OemGrid";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Catalogue() {
  usePageTitle("Supply catalogue");
  return (
    <>
      <PageHero className="!pb-[110px]">
        <Crumb items={[["Home", "/"], ["Supply catalogue"]]} />
        <div className="flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <Eyebrow tone="dark">Supply catalogue</Eyebrow>
            <SplitText as="h1" hero className="h-xl mt-[22px] max-w-[12ch]">Everything we supply.</SplitText>
          </div>
          <Reveal>
            <DownloadButton variant="primary">Download PDF</DownloadButton>
            <p className="mt-3.5 font-mono text-xs font-medium leading-none tracking-[.06em] text-white/50">{catalogue.sizeLabel}</p>
          </Reveal>
        </div>
        <Reveal className="mt-[70px]"><Flipbook /></Reveal>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <Eyebrow>Inside the catalogue</Eyebrow>
          <SplitText className="h-l mt-[22px] max-w-[16ch]">Electrical, instrumentation and mechanical supply.</SplitText>
          <Reveal stagger className="mt-11 grid gap-4 lg:grid-cols-3">
            {catalogue.categories.map((c) => (
              <div key={c.title} className="rounded-[20px] border border-line-l bg-white p-7">
                <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.12em] text-royal">{c.kicker}</span>
                <h3 className="mb-3.5 mt-3 text-[22px] font-bold leading-[1.15] stretch-110">{c.title}</h3>
                <ul className="grid list-none gap-2">
                  {c.items.map((x) => <li key={x} className="flex gap-2.5 text-[15px] text-steel before:text-signal before:content-['–']">{x}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
          <p className="muted mt-[30px] max-w-[64ch]">We offer a wide range of additional products within our supply scope, available for quick and reliable delivery whenever your operations need them. We also handle direct sourcing with other OEMs based on project needs.</p>
          <Reveal className="mt-10"><OemGrid wide /></Reveal>
        </div>
      </section>
      <CtaBand title={<>Can&rsquo;t find a part? <em className="not-italic text-signal-lit">Ask us.</em></>} text="Send us the tag, model or datasheet and our procurement team will source it." />
    </>
  );
}
