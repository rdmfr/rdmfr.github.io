import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Send, Copy, Github, Mail, Linkedin, Loader2, Check } from "lucide-react";
import { SectionHeading, Reveal, MagneticButton } from "./Primitives";
import { CONTACT, SOCIALS } from "../data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: CONTACT.subjects[0], message: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Mohon lengkapi semua field.");
      return;
    }
    setLoading(true);
    try {
      if (!process.env.REACT_APP_BACKEND_URL) {
        const body = `Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
        window.location.href = `mailto:${SOCIALS.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
        toast.success("Draft email dibuka", { description: "Silakan kirim pesan melalui aplikasi email." });
        setLoading(false);
        return;
      }
      const { data } = await axios.post(`${API}/contact`, form);
      if (data.emailed === false) {
        toast.success("Pesan tersimpan!", { description: "Terima kasih, pesanmu sudah kami terima." });
      } else {
        toast.success("Pesan terkirim!", { description: "Terima kasih — saya akan segera membalas." });
      }
      setForm({ name: "", email: "", subject: CONTACT.subjects[0], message: "" });
    } catch (err) {
      toast.error("Gagal mengirim pesan", { description: "Silakan coba lagi sebentar lagi." });
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(SOCIALS.email);
    setCopied(true);
    toast.success("Email disalin", { description: SOCIALS.email });
    setTimeout(() => setCopied(false), 1800);
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors duration-200 focus:border-indigo-400/60 focus:outline-none";

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading index="08" kicker="CONTACT" title={CONTACT.headline} subtitle={CONTACT.subheadline} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0d15]/60 p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Start a Conversation</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Punya project, ide produk, atau ingin berdiskusi tentang teknologi? Kirim pesan
                langsung lewat form ini.
              </p>
            </div>
            <div className="mt-8 space-y-3">
              <button
                onClick={copyEmail}
                className="group flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition-colors duration-200 hover:border-indigo-400/50 hover:text-white"
                data-testid="contact-copy-email"
              >
                <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-indigo-400" />{SOCIALS.email}</span>
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-zinc-500 group-hover:text-indigo-300" />}
              </button>
              <div className="flex gap-3">
                <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-indigo-400/50 hover:text-white" data-testid="contact-github">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-indigo-400/50 hover:text-white" data-testid="contact-linkedin">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <form onSubmit={submit} className="rounded-2xl border border-white/[0.08] bg-[#0b0d15]/60 p-6 sm:p-8" data-testid="contact-form">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-500">Nama</label>
                <input value={form.name} onChange={update("name")} className={inputCls} placeholder="Nama lengkap" data-testid="contact-name-input" />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-500">Email</label>
                <input type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="you@email.com" data-testid="contact-email-input" />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-500">Keperluan</label>
              <select value={form.subject} onChange={update("subject")} className={inputCls} data-testid="contact-subject-select">
                {CONTACT.subjects.map((s) => <option key={s} value={s} className="bg-[#0b0d15]">{s}</option>)}
              </select>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-500">Pesan</label>
              <textarea value={form.message} onChange={update("message")} rows={5} className={`${inputCls} resize-none`} placeholder="Ceritakan tentang project atau idemu..." data-testid="contact-message-input" />
            </div>
            <MagneticButton
              type="submit"
              strength={0.2}
              disabled={loading}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#090a0f] transition-colors duration-200 hover:bg-indigo-100 disabled:opacity-60"
              data-testid="contact-submit-btn"
            >
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Mengirim...</> : <>Kirim Pesan <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" /></>}
            </MagneticButton>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
