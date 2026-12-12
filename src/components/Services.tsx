import {
  ArrowRight,
  Baby,
  HeartPulse,
  Scissors,
  ShieldCheck,
  Sprout,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "../i18n";
import { Reveal, SectionHeading } from "./ui";

const ICONS: LucideIcon[] = [
  Baby,
  HeartPulse,
  Scissors,
  Sprout,
  Waves,
  ShieldCheck,
];

export function Services() {
  const { t } = useLang();

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-white via-blue-50/35 to-white py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] translate-x-1/2 rounded-full bg-blue-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-20 h-80 w-80 rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow={t.services.eyebrow}
            title={t.services.heading}
          />
          <Reveal delay={0.12}>
            <p className="max-w-lg text-[1rem] leading-[1.9] text-slate-700 sm:text-[1.06rem] lg:ml-auto lg:border-l lg:border-blue-200 lg:pl-8">
              {t.services.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal
                key={service.title}
                delay={(index % 3) * 0.07}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-blue-100 bg-white p-6 shadow-[0_14px_36px_-14px_rgba(23,37,84,0.16)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-300 hover:bg-gradient-to-b hover:from-white hover:to-blue-50/55 hover:shadow-[0_24px_54px_-14px_rgba(30,58,138,0.28)] sm:p-7">
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-950 via-blue-700 to-sky-400 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute -right-2 -top-4 font-display text-[5.4rem] leading-none text-blue-950/[0.05] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-blue-800/[0.1]"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-blue-950/5 text-blue-900 ring-1 ring-blue-900/15 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-blue-900 group-hover:text-white group-hover:shadow-[0_14px_28px_-10px_rgba(30,58,138,0.75)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 font-display text-[1.55rem] leading-[1.25] text-blue-950 transition-colors duration-300 group-hover:text-blue-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-[1.85] text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-blue-200/80 bg-blue-50/60 px-3 py-1 text-[0.7rem] font-medium text-blue-900/80 transition-all duration-300 group-hover:border-blue-400/60 group-hover:bg-blue-900 group-hover:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="group relative mt-12 flex flex-col gap-5 overflow-hidden rounded-[26px] border border-blue-400/20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 px-6 py-8 text-white shadow-[0_22px_54px_-15px_rgba(23,37,84,0.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_-15px_rgba(23,37,84,0.58)] sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <HeartPulse
              className="pointer-events-none absolute -bottom-10 right-20 h-44 w-44 text-sky-300/[0.08] transition-transform duration-700 group-hover:scale-110"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="font-display text-[1.68rem] leading-tight text-white">
                {t.services.ctaTitle}
              </p>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-blue-100/80">
                {t.services.ctaText}
              </p>
            </div>
            <a
              href="#book"
              className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-blue-950 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 hover:shadow-lg"
            >
              {t.services.ctaButton}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
