import { Award, Quote } from "lucide-react";
import { useLang } from "../i18n";
import { Counter, Reveal, SectionHeading } from "./ui";

export function About() {
  const { t } = useLang();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-white via-blue-50/35 to-white py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -left-32 top-24 h-[380px] w-[380px] rounded-full bg-blue-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-[340px] w-[340px] rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={t.about.eyebrow}
              title={t.about.heading}
            />

            <Reveal delay={0.12}>
              <figure className="mt-10 max-w-md rounded-2xl border border-blue-100 bg-white/90 p-6 shadow-[0_14px_36px_-14px_rgba(23,37,84,0.16)] backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_22px_45px_-14px_rgba(30,58,138,0.24)] sm:p-7">
                <Quote
                  className="h-6 w-6 text-blue-700/60"
                  aria-hidden="true"
                />
                <blockquote className="mt-3 font-display text-[1.65rem] italic leading-[1.45] text-blue-950 sm:text-[1.95rem]">
                  {t.about.pullQuote}
                </blockquote>
                <figcaption className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-blue-700/80">
                  {t.about.signatureName}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:pt-12">
            {t.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.06 * index}>
                <p
                  className={`max-w-[40rem] text-[1.02rem] leading-[1.95] text-slate-700 sm:text-[1.08rem] ${
                    index > 0 ? "mt-5" : ""
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="mt-9 flex items-center gap-5">
                <span className="h-px w-16 bg-blue-300" aria-hidden="true" />
                <div>
                  <p className="font-display text-[1.85rem] italic leading-none text-blue-950">
                    {t.about.signatureName}
                  </p>
                  <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blue-700/80">
                    {t.about.signatureRole}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Deep Blue Stats Card matching Header & Footer */}
        <Reveal>
          <div className="group relative mt-16 overflow-hidden rounded-[28px] border border-blue-400/20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 px-6 pb-10 pt-8 text-white shadow-[0_24px_60px_-15px_rgba(23,37,84,0.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(23,37,84,0.58)] sm:px-10 lg:mt-20">
            <div
              className="pointer-events-none absolute inset-0 bg-grid-dark opacity-25"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-sky-400/20 blur-[80px] transition-transform duration-700 group-hover:scale-110"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-blue-100/85">
                  {t.about.statsTitle}
                </h3>
                <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
                <span className="font-display text-[1.1rem] italic text-sky-300">
                  {t.topbar.location}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-y-9 sm:grid-cols-4 sm:gap-0">
                {t.about.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`transition-transform duration-300 hover:scale-[1.03] sm:px-6 ${
                      index > 0
                        ? "sm:border-l sm:border-white/15"
                        : "sm:pl-0"
                    }`}
                  >
                    <p className="font-display text-[clamp(2.45rem,4.3vw,3.2rem)] leading-none text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-3 text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-blue-100/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Training & Credentials Cards with Blue Shadow & Hover Animation */}
        <div className="mt-16">
          <Reveal>
            <h3 className="flex items-center gap-3 font-sans text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-blue-900">
              <Award className="h-4 w-4 text-blue-700" aria-hidden="true" />
              {t.about.credentialsTitle}
            </h3>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.credentials.map((credential, index) => (
              <Reveal key={credential.title} delay={index * 0.07} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_12px_32px_-12px_rgba(23,37,84,0.16)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-400/50 hover:bg-gradient-to-b hover:from-white hover:to-blue-50/70 hover:shadow-[0_24px_48px_-12px_rgba(30,58,138,0.28)]">
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-900 via-blue-600 to-sky-400 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-950/5 text-blue-900 ring-1 ring-blue-900/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-blue-900 group-hover:text-white group-hover:shadow-md">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <p className="mt-5 font-display text-[1.32rem] leading-snug text-blue-950 transition-colors group-hover:text-blue-900">
                    {credential.title}
                  </p>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-slate-600">
                    {credential.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
