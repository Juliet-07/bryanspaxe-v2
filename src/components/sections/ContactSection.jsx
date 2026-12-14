import { useState } from "react";
import { company, contactTopics } from "../../data/site";
import Eyebrow from "../ui/Eyebrow";
import SplitText from "../ui/SplitText";
import Reveal from "../ui/Reveal";
import { ArrowRight } from "../ui/Icons";

// Optional: set VITE_CONTACT_ENDPOINT (e.g. a Formspree URL) in .env to have the form POST there.
// Without it the form opens the visitor's email app, pre-filled for info@bryanspaxe.com.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

const lineRow = "grid gap-1.5 border-b border-line-l py-5 sm:grid-cols-[150px_1fr] sm:gap-4";
const lineKey = "font-mono text-xs uppercase leading-normal tracking-[.1em] text-steel";
const lineLink = "text-[17px] text-ink no-underline hover:text-royal";

export default function ContactSection() {
  const [note, setNote] = useState({ text: "", error: false });
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!f.name?.trim() || !/^\S+@\S+\.\S+$/.test(f.email || "")) {
      setNote({ text: "Please add your name and a valid email address.", error: true });
      return;
    }
    const form = e.currentTarget;
    if (ENDPOINT) {
      setSending(true);
      try {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(f) });
        if (!res.ok) throw new Error(res.statusText);
        setNote({ text: "Thank you. Your message has been sent and the team will reply shortly.", error: false });
        form.reset();
      } catch {
        setNote({ text: `We could not send that. Please email ${company.emails.general} or call ${company.phones[0]}.`, error: true });
      } finally {
        setSending(false);
      }
      return;
    }
    const body = `Name: ${f.name}\nCompany: ${f.company || "-"}\nPhone: ${f.phone || "-"}\nEmail: ${f.email}\n\n${f.message || ""}`;
    window.location.href = `mailto:${company.emails.general}?subject=${encodeURIComponent(`Website enquiry: ${f.topic}`)}&body=${encodeURIComponent(body)}`;
    setNote({ text: "Your email app should open with the message ready to send.", error: false });
  }

  return (
    <section className="sec" id="contact">
      <div className="wrap grid gap-[clamp(40px,6vw,100px)] lg:grid-cols-2">
        <div>
          <Eyebrow>Get in touch</Eyebrow>
          <SplitText className="h-l mt-[22px]">Talk to the people who do the work.</SplitText>
          <p className="muted mt-5 max-w-[46ch]">For service help, technical aid or project queries, reach out.</p>
          <Reveal className="mt-9 border-t border-line-l">
            <div className={lineRow}>
              <span className={lineKey}>Technical support</span>
              <div>
                {company.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className={`${lineLink} block`}>{p}</a>
                ))}
                <small className="mt-0.5 block text-[13px] text-steel">Troubleshooting and emergency call-outs</small>
              </div>
            </div>
            <div className={lineRow}><span className={lineKey}>General enquiries</span><a className={lineLink} href={`mailto:${company.emails.general}`}>{company.emails.general}</a></div>
            <div className={lineRow}><span className={lineKey}>Sales enquiries</span><a className={lineLink} href={`mailto:${company.emails.sales}`}>{company.emails.sales}</a></div>
            <div className={lineRow}>
              <span className={lineKey}>Office</span>
              <div><span className="text-[17px]">{company.address}</span><small className="mt-0.5 block text-[13px] text-steel">{company.hours}</small></div>
            </div>
          </Reveal>
        </div>
        <form onSubmit={submit} noValidate className="grid items-start gap-[18px] self-start rounded-3xl bg-ink p-[clamp(24px,3vw,40px)] text-white sm:grid-cols-2">
          <h3 className="font-display text-[26px] font-bold leading-tight stretch-110 sm:col-span-2">Send us a message</h3>
          <div className="fld"><label htmlFor="f-name">Full name</label><input id="f-name" name="name" autoComplete="name" required /></div>
          <div className="fld"><label htmlFor="f-company">Company</label><input id="f-company" name="company" autoComplete="organization" /></div>
          <div className="fld"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" required /></div>
          <div className="fld"><label htmlFor="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" /></div>
          <div className="fld sm:col-span-2">
            <label htmlFor="f-topic">I need help with</label>
            <select id="f-topic" name="topic">{contactTopics.map((t) => <option key={t}>{t}</option>)}</select>
          </div>
          <div className="fld sm:col-span-2"><label htmlFor="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="Tell us about the plant, the equipment and the timeline." /></div>
          <button type="submit" disabled={sending} className="btn btn-primary justify-center border-0 disabled:opacity-60 sm:col-span-2">
            {sending ? "Sending…" : "Send message"} <ArrowRight />
          </button>
          <p role="status" className={`min-h-[1.4em] text-sm sm:col-span-2 ${note.error ? "text-[#FFB4A8]" : "text-signal-lit"}`}>{note.text}</p>
        </form>
      </div>
    </section>
  );
}
