import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal, SectionHeading } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

interface TestimonialsProps {
  onOpenStories?: () => void;
}

const TESTIMONIALS = [
  {
    nameBn: "সাবিনা ইয়াসমিন",
    nameEn: "Sabina Yasmin",
    metaBn: "যশোর · জটিল প্রসব ও কেয়ার",
    metaEn: "Jashore · Complex Delivery & Care",
    quoteBn:
      "অনেক দুশ্চিন্তা ও ঝুঁকির মধ্যেও ডাঃ নূরজাহান (মুক্তি) ম্যাডামের আন্তরিক পরামর্শ ও দক্ষ চিকিৎসায় আমি এবং আমার সন্তান সুস্থ আছি। প্রতিটি ভিজিটেই তিনি সময় নিয়ে সবকিছু বুঝিয়ে বলেন।",
    quoteEn:
      "Despite high anxiety and risk, Dr. Nurjahan (Mukti) guided us with sincere care and skill so both I and my baby stayed safe. She explains everything patiently at every visit.",
  },
  {
    nameBn: "নুসরাত জাহান",
    nameEn: "Nusrat Jahan",
    metaBn: "যশোর · গাইনি পরামর্শ ও চিকিৎসা",
    metaEn: "Jashore · Gynae Consultation",
    quoteBn:
      "দীর্ঘদিনের সমস্যার পর সঠিক চিকিৎসা ও ধৈর্যশীল আচরণ পেয়েছি। চেম্বারের পরিবেশ, সিরিয়াল ব্যবস্থাপনা এবং ম্যাডামের আন্তরিকতা সত্যিই প্রশংসনীয়।",
    quoteEn:
      "After a long-standing issue, I received clear diagnosis and calm, reassuring care. Her patience and warm approach made a big difference.",
  },
  {
    nameBn: "তানিয়া আক্তার",
    nameEn: "Tania Akhtar",
    metaBn: "যশোর · গর্ভকালীন ফলোআপ",
    metaEn: "Jashore · Antenatal Follow-up",
    quoteBn:
      "পুরো গর্ভাবস্থায় নিয়মিত ফলোআপ ও স্পষ্ট দিকনির্দেশনায় আমরা অনেক ভরসা পেয়েছি। জরুরি প্রয়োজনেও সঠিক নির্দেশনা পাওয়ায় পরিবার নিশ্চিন্ত ছিল।",
    quoteEn:
      "Regular antenatal check-ups and clear guidance throughout pregnancy gave our family confidence and peace of mind at every stage.",
  },
  {
    nameBn: "ফারহানা রহমান",
    nameEn: "Farhana Rahman",
    metaBn: "যশোর · নরমাল ডেলিভারি প্রজেক্ট",
    metaEn: "Jashore · Normal Delivery Care",
    quoteBn:
      "প্রজেক্টের শুরু থেকে শেষ পর্যন্ত সঠিক পরামর্শ, সময়মতো রিপোর্ট দেখা এবং মানসিক সাহস পেয়েছি। পুরো প্রক্রিয়াটি অনেক স্বচ্ছ ও নিরাপদ মনে হয়েছে।",
    quoteEn:
      "From the beginning to the end of care, we received timely guidance and calm reassurance. The entire journey felt supportive and well-structured.",
  },
  {
    nameBn: "মাহমুদা খাতুন",
    nameEn: "Mahmuda Khatun",
    metaBn: "যশোর · ল্যাপারোস্কোপিক সার্জারি",
    metaEn: "Jashore · Laparoscopic Recovery",
    quoteBn:
      "অপারেশনের আগে ও পরে ম্যাডামের স্পষ্ট ব্যাখ্যা ও ফলোআপে দ্রুত সুস্থ হয়ে উঠেছি। প্রতিটি ধাপে আন্তরিকতা আমাদের অনেক ভরসা দিয়েছে।",
    quoteEn:
      "Clear explanation before and after surgery along with attentive follow-up helped me recover smoothly. Her care gave our family real confidence.",
  },
  {
    nameBn: "রুবিনা পারভীন",
    nameEn: "Rubina Parveen",
    metaBn: "যশোর · নারী স্বাস্থ্য পরামর্শ",
    metaEn: "Jashore · Women's Health Advice",
    quoteBn:
      "সংবেদনশীল বিষয়গুলো কোনো জড়তা ছাড়াই আলোচনা করতে পেরেছি। সঠিক চিকিৎসা ও সহজ ভাষায় পরামর্শের জন্য আমরা কৃতজ্ঞ।",
    quoteEn:
      "I could discuss sensitive health concerns comfortably and openly. We are grateful for the accurate treatment and clear guidance.",
  },
];

export function Testimonials({ onOpenStories }: TestimonialsProps) {
  const { lang } = useLang();

  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const bookingEl = document.getElementById("book");
    if (!bookingEl) return;
    e.preventDefault();
    bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-white via-blue-50/45 to-sky-50/35 py-20 lg:py-28"
    >
      <motion.div
        animate={{ x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        animate={{ x: [0, -18, 0], y: [0, 14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow={lang === "bn" ? "রোগীদের অভিজ্ঞতা" : "Patient Stories"}
            title={
              lang === "bn"
                ? "রোগী ও পরিবারের আস্থা ও অভিজ্ঞতা"
                : "Trusted by Patients & Families"
            }
            intro={
              lang === "bn"
                ? "ডাঃ নূরজাহান (মুক্তি)-এর চিকিৎসা, পরামর্শ ও আন্তরিক সেবার অভিজ্ঞতা তুলে ধরা হলো।"
                : "Reflections from patients and families who received care and guidance from Dr. Nurjahan (Mukti)."
            }
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.09,
              },
            },
          }}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.article
              key={item.nameEn}
              variants={{
                hidden: { opacity: 0, x: -32, y: 18 },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE },
                },
              }}
              whileHover={{ x: 4, y: -7 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-blue-200/80 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(23,37,84,0.16)] transition-all duration-300 ease-out hover:border-sky-400 hover:bg-gradient-to-br hover:from-blue-50/90 hover:via-white hover:to-sky-100/75 hover:shadow-[0_26px_60px_-14px_rgba(3,105,161,0.32)] sm:p-7"
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r from-blue-950 via-sky-600 to-amber-400 transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-950/5 text-blue-900 ring-1 ring-blue-900/15 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gradient-to-br group-hover:from-blue-900 group-hover:to-sky-700 group-hover:text-white group-hover:shadow-[0_12px_24px_-8px_rgba(3,105,161,0.65)]">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </span>

                <div
                  className="flex items-center gap-1 text-amber-500"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-amber-400 text-amber-400 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-5 text-[0.95rem] leading-[1.9] text-slate-700 transition-colors duration-300 group-hover:text-slate-800 sm:text-[1rem]">
                “{lang === "bn" ? item.quoteBn : item.quoteEn}”
              </p>

              <div className="mt-auto border-t border-blue-100 pt-5 transition-colors duration-300 group-hover:border-sky-200">
                <h3 className="font-display text-[1.45rem] leading-tight text-blue-950 transition-all duration-300 group-hover:translate-x-1 group-hover:text-sky-900">
                  {lang === "bn" ? item.nameBn : item.nameEn}
                </h3>
                <p className="mt-1 text-[0.8rem] font-medium text-slate-500 transition-colors duration-300 group-hover:text-blue-900/80">
                  {lang === "bn" ? item.metaBn : item.metaEn}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-4 rounded-[24px] border border-blue-200/80 bg-white/90 px-6 py-6 shadow-[0_14px_36px_-14px_rgba(23,37,84,0.16)] backdrop-blur transition-all duration-300 hover:border-sky-400 hover:bg-gradient-to-r hover:from-blue-50/70 hover:via-white hover:to-sky-50/70 hover:shadow-[0_22px_48px_-14px_rgba(3,105,161,0.26)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-[0.92rem] leading-relaxed text-slate-700 sm:text-[0.98rem]">
              {lang === "bn"
                ? "পরামর্শ বা সিরিয়ালের জন্য সরাসরি যোগাযোগ করুন অথবা অনলাইনে অ্যাপয়েন্টমেন্ট বুক করুন।"
                : "Need a consultation or serial? Reach out directly or book an appointment online."}
            </p>
            <a
              href="#book"
              onClick={handleBookingClick}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-950 via-blue-900 to-sky-800 px-6 py-3 text-xs font-semibold text-white shadow-[0_12px_26px_-8px_rgba(30,58,138,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-900 hover:to-sky-700 hover:shadow-[0_18px_34px_-8px_rgba(3,105,161,0.65)]"
            >
              {lang === "bn" ? "অ্যাপয়েন্টমেন্ট নিন" : "Book Appointment"}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
