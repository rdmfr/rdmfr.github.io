import React, { useState } from "react";
import { toast } from "sonner";
import { Copy, Check, Loader2, CheckCircle2 } from "lucide-react";
import { SectionHeading, Reveal, Container } from "./Primitives";
import { CONTACT, SOCIALS, SECTIONS, waLink } from "../data/portfolio";
import StarBorder from "./reactbits/StarBorder";

const EMPTY = { name: "", email: "", whatsapp: "", subject: CONTACT.subjects[0], message: "" };

// Netlify Forms: body harus x-www-form-urlencoded dan menyertakan form-name.
const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join("&");

const waFromForm = (f) =>
  waLink(
    [`Halo, saya ${f.name || "pengunjung portfolio"}.`, f.subject ? `Keperluan: ${f.subject}.` : "", f.message]
      .filter(Boolean)
      .join(" ")
  );

const inputCls =
  "w-full rounded-[10px] border border-sand-strong bg-paper px-3.5 py-3 text-base font-normal sm:text-[15px] text-ink placeholder:text-[#7D877C] transition-colors focus:border-olive focus:outline-none";
const labelCls = "flex flex-col gap-1.5 text-[13px] font-bold text-ink";

export const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [sentData, setSentData] = useState(null);
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Mohon lengkapi Nama, Email, dan Pesan.");
      return;
    }
    const honeypot = e.currentTarget.elements["bot-field"]?.value || "";
    setState("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "kontak", "bot-field": honeypot, ...form }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSentData(form);
      setForm(EMPTY);
      setState("sent");
    } catch (err) {
      setState("error");
      toast.error("Pesan belum terkirim", { description: "Silakan coba lagi, atau langsung chat lewat WhatsApp." });
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(SOCIALS.email);
    setCopied(true);
    toast.success("Email disalin", { description: SOCIALS.email });
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading section={SECTIONS.contact} title={CONTACT.headline} subtitle={CONTACT.subheadline} />

        <div className="mt-8 flex flex-wrap gap-6">
          <Reveal className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-[22px] bg-ink p-6 text-rice sm:p-[30px]">
            <h3 className="m-0 text-xl font-bold">Start a Conversation</h3>
            <p className="m-0 text-[#C9D2C6]">
              Punya project, ide produk, atau ingin berdiskusi tentang teknologi? Kirim pesan
              langsung lewat form ini.
            </p>
            <StarBorder
              as="a"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              theme="dark"
              color="#FBFBF6"
              backgroundColor="#E0A12E"
              textColor="#20241F"
              borderColor="rgba(251, 251, 246, 0.25)"
              radius={12}
              thickness={1.5}
              duration={4.5}
              glow={0.8}
              className="w-full px-[18px] py-3.5 text-center font-bold"
              data-testid="contact-whatsapp"
            >
              Chat WhatsApp
            </StarBorder>
            <button
              type="button"
              onClick={copyEmail}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#4A584C] px-4 py-3 text-left text-rice transition-colors hover:border-sand"
              data-testid="contact-copy-email"
              aria-label={`Salin email ${SOCIALS.email}`}
            >
              <span className="truncate">{SOCIALS.email}</span>
              {copied ? <Check className="h-4 w-4 shrink-0 text-olive-light" aria-hidden="true" /> : <Copy className="h-4 w-4 shrink-0 text-[#A9B5A6]" aria-hidden="true" />}
            </button>
            <div className="flex gap-2.5">
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl border border-[#4A584C] p-[11px] text-center text-rice no-underline transition-colors hover:border-sand" data-testid="contact-github">
                GitHub
              </a>
              <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl border border-[#4A584C] p-[11px] text-center text-rice no-underline transition-colors hover:border-sand" data-testid="contact-linkedin">
                LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="min-w-0 flex-[999_1_520px]">
            {state === "sent" ? (
              <div className="flex h-full flex-col items-start justify-center gap-3 rounded-[22px] border border-sand-line bg-rice p-6 sm:p-[30px]" role="status" data-testid="contact-success">
                <CheckCircle2 className="h-9 w-9 text-olive" aria-hidden="true" />
                <h3 className="m-0 text-xl font-bold">Pesan terkirim. Terima kasih!</h3>
                <p className="m-0 text-ink-soft">Saya akan membalas lewat email{sentData?.whatsapp ? " atau WhatsApp" : ""} secepatnya.</p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  <a
                    href={waFromForm(sentData || {})}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap rounded-full bg-turmeric px-6 py-3 font-bold text-ink no-underline transition-colors hover:bg-[#D3941F]"
                    data-testid="contact-success-whatsapp"
                  >
                    Atau chat WhatsApp
                  </a>
                  <button type="button" onClick={() => setState("idle")} className="whitespace-nowrap rounded-full border border-olive px-6 py-3 font-semibold text-olive transition-colors hover:bg-olive hover:text-rice">
                    Kirim pesan lain
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="kontak"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={submit}
                className="grid grid-cols-1 gap-4 rounded-[22px] border border-sand-line bg-rice p-6 sm:grid-cols-2 sm:p-[30px]"
                data-testid="contact-form"
              >
                <input type="hidden" name="form-name" value="kontak" />
                <p className="hidden">
                  <label>
                    Jangan diisi: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>
                <label className={labelCls} htmlFor="contact-name">
                  Nama
                  <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={update("name")} className={inputCls} placeholder="Nama lengkap" required data-testid="contact-name-input" />
                </label>
                <label className={labelCls} htmlFor="contact-email">
                  Email
                  <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="you@email.com" required data-testid="contact-email-input" />
                </label>
                <label className={labelCls} htmlFor="contact-whatsapp">
                  No. WhatsApp
                  <input id="contact-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={form.whatsapp} onChange={update("whatsapp")} className={inputCls} placeholder="08xx" data-testid="contact-whatsapp-input" />
                </label>
                <label className={labelCls} htmlFor="contact-subject">
                  Keperluan
                  <select id="contact-subject" name="subject" value={form.subject} onChange={update("subject")} className={inputCls} data-testid="contact-subject-select">
                    {CONTACT.subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label className={`${labelCls} sm:col-span-2`} htmlFor="contact-message">
                  Pesan
                  <textarea id="contact-message" name="message" value={form.message} onChange={update("message")} rows={4} className={`${inputCls} resize-none`} placeholder="Ceritakan tentang project atau idemu..." required data-testid="contact-message-input" />
                </label>

                {state === "error" && (
                  <p className="m-0 rounded-xl bg-[#F4E3B5] px-4 py-3 text-sm text-[#7A4520] sm:col-span-2" role="alert" data-testid="contact-error">
                    Pesan belum terkirim. Coba lagi, atau{" "}
                    <a href={waFromForm(form)} target="_blank" rel="noopener noreferrer" className="font-bold text-[#7A4520] underline">
                      kirim isi pesan ini lewat WhatsApp
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="inline-flex items-center gap-2 justify-self-start whitespace-nowrap rounded-full bg-olive px-7 py-3.5 text-base font-bold text-rice transition-colors hover:bg-[#344A37] disabled:opacity-60 sm:col-span-2"
                  data-testid="contact-submit-btn"
                >
                  {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Mengirim...</> : "Kirim Pesan"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
