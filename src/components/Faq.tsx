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
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-white via-blue-50/45 to-sky-50/35 py-20 lg:py-28"
    >
      <motion.div
        animate={{ y: [0, -14, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        animate={{ y: [0, 14, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl"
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
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="group mt-9 overflow-hidden rounded-2xl border border-blue-200/90 bg-white shadow-[0_16px_40px_-14px_rgba(23,37,84,0.18)] transition-all duration-300 hover:border-sky-400 hover:bg-gradient-to-br hover:from-blue-50/90 hover:via-white hover:to-sky-50/80 hover:shadow-[0_26px_58px_-14px_rgba(3,105,161,0.32)]"
            >
              <div className="space-y-3.5 border-b border-blue-100/90 bg-gradient-to-br from-blue-50/75 via-white to-sky-50/50 px-5 py-5 transition-colors duration-300 group-hover:from-blue-100/60 group-hover:to-sky-100/50">
                <p className="text-[0.94rem] font-semibold leading-relaxed tracking-wide text-blue-950 transition-colors duration-300 group-hover:text-blue-900">
                  {t.faq.footerText}
                </p>

                <a
                  href={SERIAL_CALL_HREF}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-blue-50/80 px-3 py-1.5 font-display text-[1.42rem] tracking-tight text-blue-950 transition-all duration-300 hover:translate-x-1 hover:bg-blue-900 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-blue-800 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  <span>{SERIAL_CALL_DISPLAY}</span>
                </a>

                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[0.92rem] font-semibold tracking-wide text-emerald-700 transition-all duration-300 hover:translate-x-1 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4 transition-transform duration-300 hover:scale-110" aria-hidden="true" />
                    <span>
                      {lang === "bn"
                        ? `WhatsApp: ${WHATSAPP_DISPLAY}`
                        : `WhatsApp: ${WHATSAPP_DISPLAY}`}
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-blue-950 via-blue-900 to-sky-900 px-5 py-3.5 text-white transition-all duration-300 group-hover:from-blue-900 group-hover:to-sky-800">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-blue-100/95">
                  {t.topbar.hours}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[0.76rem] font-semibold tracking-wide text-sky-100 ring-1 ring-white/20 transition-all duration-300 hover:scale-105 hover:bg-amber-300 hover:text-blue-950 hover:ring-amber-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </motion.div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.07 },
              },
            }}
            className="space-y-4"
          >
            {t.faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.li
                  key={item.question}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: EASE },
                    },
                  }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-blue-400 bg-gradient-to-br from-white via-blue-50/40 to-sky-50/40 shadow-[0_20px_46px_-14px_rgba(30,58,138,0.28)]"
                      : "border-blue-100 bg-white/95 shadow-[0_10px_28px_-12px_rgba(23,37,84,0.14)] hover:border-sky-400 hover:bg-gradient-to-r hover:from-blue-50/85 hover:via-sky-50/65 hover:to-blue-100/50 hover:shadow-[0_20px_44px_-12px_rgba(3,105,161,0.28)]"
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
                          className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[0.95rem] italic transition-all duration-300 ${
                            isOpen
                              ? "bg-blue-900 text-amber-300 shadow-sm"
                              : "bg-blue-50 text-blue-900/70 group-hover:scale-110 group-hover:bg-blue-900 group-hover:text-amber-300"
                          }`}
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-[1.24rem] font-medium leading-snug tracking-tight transition-all duration-300 sm:text-[1.42rem] ${
                            isOpen
                              ? "text-blue-950"
                              : "text-slate-900 group-hover:translate-x-1 group-hover:text-blue-900"
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-blue-900 bg-blue-900 text-amber-300 shadow-md"
                            : "border-blue-200 bg-blue-50/80 text-blue-900 group-hover:scale-110 group-hover:border-blue-900 group-hover:bg-blue-900 group-hover:text-amber-300 group-hover:shadow-md"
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
                        transition={{ duration: 0.38, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial={{ y: -6, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -4, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="border-t border-blue-200/70 bg-gradient-to-r from-blue-50/55 via-sky-50/45 to-white px-6 pb-6 pt-4 text-[0.95rem] font-normal leading-[1.95] tracking-[0.01em] text-slate-700 sm:pl-16 sm:pr-12 sm:text-[0.99rem]"
                        >
                          {item.answer}
                        </motion.p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </motion.ul>
        </Reveal>
      </div>
    </section>
  );
}
