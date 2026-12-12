import {
  ArrowUpRight,
  Clock,
  Info,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { CONTACT, mapHref, useLang } from "../i18n";
import { Reveal, SectionHeading } from "./ui";

const SERIAL_CALL_HREF = "tel:+8801926576245";

function MapArtwork({ variant }: { variant: number }) {
  return (
    <svg
      viewBox="0 0 640 260"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`map-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EFF6FF" />
          <stop offset="1" stopColor="#DBEAFE" />
        </linearGradient>
        <pattern
          id={`map-grid-${variant}`}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 0H0V32"
            fill="none"
            stroke="#1E3A8A"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="640" height="260" fill={`url(#map-bg-${variant})`} />
      <rect width="640" height="260" fill={`url(#map-grid-${variant})`} />

      <g fill="#1E3A8A" opacity={variant === 0 ? "0.1" : "0.08"}>
        <rect x="46" y="34" width="70" height="44" rx="5" />
        <rect x="132" y="24" width="48" height="54" rx="5" />
        <rect x="196" y="44" width="60" height="34" rx="5" />
        <rect x="292" y="30" width="74" height="48" rx="5" />
        <rect x="388" y="42" width="52" height="36" rx="5" />
        <rect x="466" y="26" width="84" height="52" rx="5" />
        <rect x="572" y="44" width="46" height="34" rx="5" />
        <rect x="44" y="188" width="62" height="42" rx="5" />
        <rect x="126" y="198" width="76" height="32" rx="5" />
        <rect x="238" y="188" width="54" height="42" rx="5" />
        <rect x="356" y="196" width="82" height="34" rx="5" />
        <rect x="462" y="188" width="58" height="42" rx="5" />
        <rect x="548" y="198" width="70" height="32" rx="5" />
      </g>

      <g
        stroke="#ffffff"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M-30 158C96 150 168 178 268 146S436 100 670 128" />
        <path d="M112 -20C136 56 104 110 158 210 176 246 178 258 178 280" />
        <path d="M430 -20C408 74 470 142 448 280" />
        <path d="M-20 92C90 84 160 104 250 88" strokeWidth="8" />
      </g>

      <g
        stroke="#60A5FA"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeDasharray="7 9"
        fill="none"
      >
        <path d="M-30 158C96 150 168 178 268 146S436 100 670 128" />
        <path d="M112 -20C136 56 104 110 158 210 176 246 178 258 178 280" />
      </g>
    </svg>
  );
}

export function Chambers() {
  const { t } = useLang();

  return (
    <section
      id="chambers"
      className="relative overflow-hidden border-y border-blue-100 bg-gradient-to-b from-blue-50/60 via-white to-blue-50/50 py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.chambers.eyebrow}
            title={t.chambers.heading}
            intro={t.chambers.intro}
            className="max-w-2xl"
          />
          <Reveal delay={0.15}>
            <a
              href={CONTACT.phoneHref || SERIAL_CALL_HREF}
              className="inline-flex items-center gap-2 rounded-full border border-blue-900/20 bg-white px-5 py-3 text-xs font-semibold text-blue-950 shadow-[0_10px_28px_-10px_rgba(23,37,84,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-blue-900 hover:text-white hover:shadow-[0_16px_34px_-10px_rgba(30,58,138,0.4)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {t.chambers.footerCta}
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {t.chambers.cards.map((card, index) => (
            <Reveal key={card.name} delay={index * 0.1} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-blue-100 bg-white shadow-[0_16px_40px_-14px_rgba(23,37,84,0.18)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-300 hover:bg-gradient-to-b hover:from-white hover:to-blue-50/50 hover:shadow-[0_26px_58px_-14px_rgba(30,58,138,0.28)]">
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-950 via-blue-700 to-sky-400 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <a
                  href={mapHref(card.mapQuery)}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block h-44 overflow-hidden bg-blue-100 sm:h-48"
                  aria-label={`${card.name} — ${t.chambers.directionsLabel}`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <MapArtwork variant={index} />
                  </div>

                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/95 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-blue-950 shadow-sm backdrop-blur transition-colors duration-300 group-hover:border-blue-400 group-hover:bg-blue-900 group-hover:text-white">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {card.tag}
                  </span>

                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-blue-950/90 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-white shadow-sm backdrop-blur transition-colors duration-300 group-hover:bg-blue-900">
                    <Clock className="h-3 w-3 text-sky-300" aria-hidden="true" />
                    {card.badge}
                  </span>

                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 group-hover:-translate-y-[58%] group-hover:scale-110">
                    <span className="relative grid h-11 w-11 place-items-center rounded-full bg-blue-900 text-white shadow-[0_14px_30px_-8px_rgba(30,58,138,0.85)] transition-colors duration-300 group-hover:bg-blue-950">
                      <span
                        className="map-pulse absolute inset-0 rounded-full text-blue-500/60"
                        aria-hidden="true"
                      />
                      <MapPin className="relative h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>

                  <span className="absolute inset-x-4 bottom-3.5 flex items-center justify-between text-[0.58rem] font-medium tracking-[0.08em] text-blue-950/70">
                    <span>{card.coords}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-blue-950 opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:bg-blue-900 group-hover:text-white group-hover:opacity-100">
                      {t.chambers.directionsLabel}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-[1.75rem] leading-tight text-blue-950 transition-colors duration-300 group-hover:text-blue-900">
                    {card.name}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-[0.84rem] leading-relaxed text-slate-600">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-800 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    {card.address}
                  </p>

                  <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/55 p-4 transition-colors duration-300 group-hover:border-blue-200 group-hover:bg-blue-50/90">
                    <div className="flex items-center justify-between gap-3 border-b border-blue-200/60 pb-3">
                      <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-blue-900/75">
                        {t.chambers.hoursLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-emerald-700 ring-1 ring-emerald-200/70">
                        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                        {card.badge}
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-4 pt-3">
                      <div>
                        <p className="font-display text-[1.5rem] leading-none text-blue-950">
                          {card.hours}
                        </p>
                        <p className="mt-2 text-[0.76rem] text-slate-600">
                          {card.days}
                        </p>
                      </div>
                      <p className="text-right">
                        <span className="block text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-blue-900/70">
                          {t.chambers.closedLabel}
                        </span>
                        <span className="mt-1 block text-[0.76rem] text-slate-700">
                          {card.closed}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 flex items-center gap-2 text-[0.75rem] text-slate-600">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700/60"
                      aria-hidden="true"
                    />
                    {card.note}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                    <a
                      href={mapHref(card.mapQuery)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-blue-950 px-4 py-2.5 text-[0.74rem] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(23,37,84,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_14px_26px_-6px_rgba(29,78,216,0.55)]"
                    >
                      <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                      {t.chambers.directionsLabel}
                    </a>
                    <a
                      href={SERIAL_CALL_HREF}
                      className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2.5 text-[0.74rem] font-semibold text-blue-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-blue-900 hover:text-white hover:shadow-[0_12px_24px_-8px_rgba(30,58,138,0.45)]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.chambers.callLabel}
                    </a>
                    <span className="ml-auto hidden items-center gap-1.5 text-[0.6rem] text-slate-500 sm:flex">
                      <MapPin className="h-3 w-3 text-blue-800/70" aria-hidden="true" />
                      {t.chambers.mapNote}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-blue-200/80 bg-white/90 p-6 shadow-[0_16px_42px_-14px_rgba(23,37,84,0.18)] backdrop-blur transition-all duration-300 hover:border-blue-300 hover:shadow-[0_22px_50px_-14px_rgba(30,58,138,0.24)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="flex items-start gap-3 text-[0.86rem] leading-relaxed text-slate-700">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-800"
                aria-hidden="true"
              />
              {t.chambers.footerNote}
            </p>
            <a
              href={CONTACT.phoneHref || SERIAL_CALL_HREF}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-3 text-xs font-semibold text-white shadow-[0_10px_26px_-8px_rgba(30,58,138,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-[0_16px_32px_-8px_rgba(23,37,84,0.65)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {t.chambers.footerCta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
