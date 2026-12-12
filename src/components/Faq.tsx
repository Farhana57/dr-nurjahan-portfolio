import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Plus } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal, SectionHeading } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const SERIAL_CALL_DISPLAY = "01926-576245";
const SERIAL_CALL_HREF = "tel:+8801926576245";
const WHATSAPP_DISPLAY = "01601874467";
const WHATSAPP_NUMBER = "8801601874467";

export function Faq() {
  const { t, lang } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.floating.whatsappMessage
  )}`;

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-white via-blue-50/35 to-white py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={t.faq.eyebrow}
            title={t.faq.heading}
            intro={t.faq.intro}
          />

          <Reveal delay={0.15}>
            <div className="group mt-9 overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-[0_16px_40px_-14px_rgba(23,37,84,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_24px_54px_-14px_rgba(30,58,138,0.28)]">
              <div className="space-y-3 border-b border-blue-100 bg-gradient-to-br from-blue-50/70 to-white px-5 py-5">
                <p className="text-[0.9rem] font-semibold text-blue-950">
                  {t.faq.footerText}
                </p>
                <a
                  href={SERIAL_CALL_HREF}
                  className="inline-flex items-center gap-2 font-display text-[1.4rem] text-blue-900 transition-all duration-300 hover:translate-x-0.5 hover:text-blue-700"
                >
                  <Phone className="h-4 w-4 text-blue-800" aria-hidden="true" />
                  <span>{SERIAL_CALL_DISPLAY}</span>
                </a>
                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-emerald-700 transition-all duration-300 hover:translate-x-0.5 hover:text-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === "bn"
                        ? `WhatsApp: ${WHATSAPP_DISPLAY}`
                        : `WhatsApp: ${WHATSAPP_DISPLAY}`}
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-blue-950 to-blue-900 px-5 py-3.5 text-white">
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-blue-100/85">
                  {t.topbar.hours}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.74rem] font-semibold text-sky-200 transition-all duration-300 hover:bg-white hover:text-blue-950"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <ul className="space-y-4">
            {t.faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <li
                  key={item.question}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-blue-300 bg-white shadow-[0_18px_42px_-14px_rgba(30,58,138,0.24)]"
                      : "border-blue-100 bg-white/95 shadow-[0_10px_28px_-12px_rgba(23,37,84,0.14)] hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-[0_18px_38px_-12px_rgba(30,58,138,0.22)]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      className="flex w-full cursor-pointer items-start justify-between gap-5 px-5 py-5 text-left sm:px-6 sm:py-6"
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={`mt-1 font-display text-[1rem] italic transition-colors duration-300 ${
                            isOpen
                              ? "text-blue-800"
                              : "text-blue-900/50 group-hover:text-blue-800"
                          }`}
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-[1.24rem] leading-snug transition-colors duration-300 sm:text-[1.42rem] ${
                            isOpen
                              ? "text-blue-900"
                              : "text-blue-950 group-hover:text-blue-800"
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-blue-900 bg-blue-900 text-white shadow-md"
                            : "border-blue-200 bg-blue-50/70 text-blue-900 group-hover:scale-105 group-hover:border-blue-900 group-hover:bg-blue-900 group-hover:text-white"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-blue-100/80 bg-blue-50/35 px-6 pb-6 pt-4 text-[0.94rem] leading-[1.9] text-slate-700 sm:pl-14 sm:pr-12 sm:text-[0.98rem]">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
