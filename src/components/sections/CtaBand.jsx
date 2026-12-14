import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Button from "../ui/Button";
import DownloadButton from "../ui/DownloadButton";
import ControlLoopCanvas from "./ControlLoopCanvas";

/** Full-width closing call to action over the animated control-loop diagram. */
export default function CtaBand({ title = <>Let&rsquo;s keep your plant <em className="not-italic text-signal-lit">in control.</em></>, text }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <ControlLoopCanvas className="absolute inset-0 -z-10 h-full w-full opacity-90" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_20%_50%,rgba(7,16,41,.95),rgba(7,16,41,.5)_70%,rgba(7,16,41,.2))]" />
      <div className="wrap py-[clamp(100px,12vw,180px)]">
        <Eyebrow tone="dark">Start a conversation</Eyebrow>
        <SplitText as="h2" className="mt-[22px] max-w-[12ch] text-[clamp(44px,7vw,112px)] font-extrabold leading-[.92] tracking-[-.035em] stretch-122">
          {title}
        </SplitText>
        {text && <p className="muted-d mt-6 max-w-[52ch]">{text}</p>}
        <div className="mt-10 flex flex-wrap gap-3.5">
          <Button to="/#contact" arrow>Talk to an engineer</Button>
          <DownloadButton variant="ghost">Download supply catalogue</DownloadButton>
        </div>
      </div>
    </section>
  );
}
