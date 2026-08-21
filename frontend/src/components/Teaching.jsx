import React from "react";
import { SectionHeading } from "./Primitives";
import { TEACHING } from "../data/portfolio";
import { GraduationCap } from "lucide-react";

export const Teaching = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="rounded-3xl border border-violet-500/15 bg-gradient-to-b from-violet-500/[0.06] to-transparent p-6 sm:p-10 lg:p-14">
        <SectionHeading index="06" kicker="TEACHING & SHARING" title="Teaching & Sharing" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
              <GraduationCap className="h-8 w-8 text-violet-300" />
            </div>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Selain menjadi developer, saya juga mengajar Informatika dan Pemrograman
              Berorientasi Objek — berbagi pengetahuan tentang fondasi dan praktik pengembangan
              perangkat lunak.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TEACHING.map((t, i) => (
                <div
                  key={t.title}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-200 hover:border-violet-400/30"
                  data-testid={`teaching-${i}`}
                >
                  <div className="font-mono text-sm font-semibold text-violet-200">{t.title}</div>
                  <div className="mt-1.5 text-xs leading-snug text-zinc-400">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
