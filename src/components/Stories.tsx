import {
  ArrowLeft,
  Award,
  HeartPulse,
  MapPin,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { useLang } from "../i18n";

interface SuccessStoriesProps {
  onBackToHome?: () => void;
}

export function SuccessStories({ onBackToHome }: SuccessStoriesProps) {
  const { lang } = useLang();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/70 via-white to-blue-50/40 py-16 lg:py-24">
      <div className="shell mx-auto max-w-4xl space-y-8">
        {/* Top Back Navigation */}
        {onBackToHome && (
          <div>
            <button
              type="button"
              onClick={onBackToHome}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-950 shadow-[0_8px_22px_-8px_rgba(23,37,84,0.2)] transition-all duration-300 hover:-translate-x-0.5 hover:border-blue-900 hover:bg-blue-900 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              {lang === "bn" ? "হোম পেজে ফিরে যান" : "Back to Home"}
            </button>
          </div>
        )}

        {/* Page Header Banner (Deep Blue Theme) */}
        <div className="group relative overflow-hidden rounded-[28px] border border-blue-400/25 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 p-8 text-white shadow-[0_24px_60px_-15px_rgba(23,37,84,0.48)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(23,37,84,0.6)] sm:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-10 -translate-y-10 rounded-full bg-sky-400/20 blur-3xl transition-transform duration-700 group-hover:scale-110" />
          <div className="pointer-events-none absolute -bottom-16 left-10 h-44 w-44 rounded-full bg-blue-500/20 blur-2xl" />

          <div className="relative z-10 space-y-4">
            <span className="inline-block rounded-full border border-sky-300/30 bg-white/10 px-4 py-1 text-[0.72rem] font-bold uppercase tracking-widest text-sky-200 backdrop-blur">
              {lang === "bn"
                ? "মেডিকেল সাকসেস স্টোরি ও কেস স্টাডি"
                : "Medical Success Story & Case Study"}
            </span>
            <h1 className="font-display text-2xl font-bold leading-snug text-white sm:text-4xl">
              {lang === "bn"
                ? "পূর্বের ৩ সিজারিয়ানের পর চতুর্থ সিজারে জটিল সেন্ট্রাল প্লাসেন্টা প্রিভিয়ার সফল অস্ত্রোপচার"
                : "Successful Complex Central Placenta Previa Surgery After 3 Previous C-Sections"}
            </h1>
            <p className="flex items-center gap-2.5 pt-1 text-sm text-blue-100/90 sm:text-base">
              <Stethoscope className="h-4 w-4 shrink-0 text-sky-300" />
              <span>
                {lang === "bn"
                  ? "ডাঃ নূরজাহান (মুক্তি) — এমবিবিএস, এফসিপিএস (গাইনি এন্ড অবস্), ল্যাপারোস্কোপিক সার্জন"
                  : "Dr. Nurjahan (Mukti) — MBBS, FCPS (Obs & Gynae), Laparoscopic Surgeon"}
              </span>
            </p>
          </div>
        </div>

        {/* Main Article Content Card */}
        <div className="space-y-8 rounded-[28px] border border-blue-100 bg-white p-6 shadow-[0_18px_46px_-14px_rgba(23,37,84,0.18)] sm:p-10">
          {/* Highlight Info Cards with Hover Animation */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="group flex items-center gap-3.5 rounded-2xl border border-blue-100 bg-blue-50/45 p-4 shadow-[0_8px_22px_-10px_rgba(23,37,84,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-[0_16px_32px_-10px_rgba(30,58,138,0.24)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-900/10 text-blue-900 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-900 group-hover:text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  {lang === "bn" ? "অস্ত্রোপচারের স্থান:" : "Location:"}
                </span>
                <span className="text-sm font-bold text-blue-950">
                  ইবনে সিনা হাসপাতাল, যশোর
                </span>
              </div>
            </div>

            <div className="group flex items-center gap-3.5 rounded-2xl border border-blue-100 bg-blue-50/45 p-4 shadow-[0_8px_22px_-10px_rgba(23,37,84,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-[0_16px_32px_-10px_rgba(30,58,138,0.24)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-700 transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  {lang === "bn" ? "রোগীর অবস্থা:" : "Patient Status:"}
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  সুস্থ ও স্থিতিশীল (Stable)
                </span>
              </div>
            </div>

            <div className="group flex items-center gap-3.5 rounded-2xl border border-blue-100 bg-blue-50/45 p-4 shadow-[0_8px_22px_-10px_rgba(23,37,84,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-[0_16px_32px_-10px_rgba(30,58,138,0.24)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-900/10 text-blue-900 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-900 group-hover:text-white">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  {lang === "bn" ? "অভিজ্ঞতা:" : "Experience:"}
                </span>
                <span className="text-sm font-bold text-blue-950">
                  ২০ বছর ধরে সফল অপারেশন
                </span>
              </div>
            </div>
          </div>

          {/* Article Paragraphs */}
          <div className="space-y-6 text-base leading-[1.9] text-slate-700 sm:text-[1.05rem]">
            <p>
              {lang === "bn"
                ? "গতকাল রাতে প্রয়োজনীয় প্রস্তুতি, সিনিয়র এনেস্থেটিস্ট ও দক্ষ টিম নিয়ে অত্যন্ত সতর্কতার সঙ্গে অস্ত্রোপচারটি সম্পন্ন করেন ডা. নূরজাহান (মুক্তি)। তিনি দীর্ঘ ২০ বছর যাবত দক্ষতা এবং সফলতার সহিত অস্ত্রোপচার করছেন এবং রোগী দেখছেন।"
                : "Last night, Dr. Nurjahan (Mukti) successfully completed a highly delicate surgery with proper preparation, a senior anesthetist, and an expert team. She has been operating and treating patients with great skill and success for over 20 years."}
            </p>

            <p>
              {lang === "bn"
                ? "পূর্বের তিনটা সিজার থাকালে জরায়ু ও অন্যান্য নাড়িগুলো খুব খারাপভাবে জড়ানো ছিল। অত্যন্ত দক্ষতার সাথে সেগুলো মুক্ত করে জরায়ুসহ ফুলটাকে বের করে নিয়ে আসেন। রোগীর শারীরিক অবস্থা বর্তমানে ভালো ও স্থিতিশীল রয়েছে।"
                : "Due to three previous C-sections, the uterus and surrounding tissues were severely adhered. With utmost precision and expertise, she carefully freed them and safely delivered the baby along with the placenta. The patient's physical condition is currently good and stable."}
            </p>

            <div className="group space-y-3 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/80 to-sky-50/50 p-6 shadow-[0_12px_28px_-12px_rgba(23,37,84,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_18px_36px_-12px_rgba(30,58,138,0.22)]">
              <h3 className="flex items-center gap-2 text-lg font-bold text-blue-950 sm:text-xl">
                <HeartPulse className="h-5 w-5 text-blue-800 transition-transform duration-300 group-hover:scale-110" />
                {lang === "bn"
                  ? "রোগীর পটভূমি ও জটিলতা"
                  : "Patient Background & Complications"}
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-slate-700 sm:text-base">
                {lang === "bn"
                  ? "হাসপাতাল সূত্রে জানা যায়, ৩০ বছর বয়সী সাবিনা ইয়াসমিন চতুর্থবারের মতো গর্ভধারণ করেন। এর আগে তার তিনটি সন্তানই সিজারিয়ান অস্ত্রোপচারের মাধ্যমে জন্মগ্রহণ করে। এবারের গর্ভাবস্থায় পরীক্ষা-নিরীক্ষার মাধ্যমে তার 4th gravida with central placenta previa with previous 3 Caesarean section শনাক্ত হয়।"
                  : "According to hospital sources, 30-year-old Sabina Yasmin was pregnant for the fourth time, with her previous three children born via C-sections. Routine check-ups during this pregnancy identified her condition as 4th gravida with central placenta previa with previous 3 C-sections."}
              </p>
            </div>

            <h3 className="pt-2 font-display text-xl font-bold text-blue-950 sm:text-2xl">
              {lang === "bn"
                ? "সেন্ট্রাল প্লাসেন্টা প্রিভিয়া এবং ঝুঁকি"
                : "Central Placenta Previa and Risks"}
            </h3>
            <p>
              {lang === "bn"
                ? "এই অবস্থায় কোনো ডাক্তার অপারেশন করতে রাজি হয়নি। যার কারণে রোগীকে ঢাকায় রেফার করা হয়। সেন্ট্রাল প্লাসেন্টা প্রিভিয়া গর্ভাবস্থার একটি গুরুত্বপূর্ণ জটিলতা। এ অবস্থায় প্লাসেন্টা জরায়ুর নিচের অংশে অবস্থান করে এবং জরায়ু মুখ সম্পূর্ণভাবে ঢেকে দিতে পারে। বিশেষ করে পূর্বে একাধিক সিজারিয়ান অস্ত্রোপচারের ইতিহাস থাকলে এ ধরনের গর্ভাবস্থায় অতিরিক্ত রক্তক্ষরণসহ মৃত্যুঝুঁকি থাকে।"
                : "No other doctors were willing to perform the operation in this critical state, which is why the patient was advised to be referred to Dhaka. Central placenta previa is a major pregnancy complication where the placenta implants low in the uterus and completely covers the cervix. Especially with a history of multiple prior C-sections, such pregnancies carry severe risks of massive hemorrhage and life-threatening complications."}
            </p>

            <p>
              {lang === "bn"
                ? "রোগীর অবস্থা ও সম্ভাব্য ঝুঁকি বিবেচনায় প্রয়োজনীয় প্রস্তুতি গ্রহণের পর ডা. নূরজাহান (মুক্তি) অস্ত্রোপচারটি সম্পন্ন করেন। অস্ত্রোপচারের পর রোগীকে পর্যবেক্ষণে রাখা হয়েছে এবং বর্তমানে তার অবস্থা সন্তোষজনক বলে জানা গেছে।"
                : "Considering the patient's critical condition and potential risks, Dr. Nurjahan (Mukti) successfully performed the surgery after taking all necessary preparations. The patient has been kept under close observation post-surgery and her condition is reported to be satisfactory."}
            </p>
          </div>

          {/* Doctor's Expert Advice Box */}
          <div className="space-y-3 rounded-2xl border border-blue-200/90 bg-gradient-to-r from-blue-950/[0.04] to-sky-500/[0.06] p-6 shadow-[0_12px_30px_-12px_rgba(23,37,84,0.14)] transition-all duration-300 hover:border-blue-300 hover:shadow-[0_18px_38px_-12px_rgba(30,58,138,0.22)]">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-900">
              {lang === "bn"
                ? "বিশেষজ্ঞ চিকিৎসকের পরামর্শ"
                : "Expert Medical Advice"}
            </h4>
            <blockquote className="border-l-4 border-blue-800 pl-4 text-sm italic leading-relaxed text-slate-800 sm:text-base">
              {lang === "bn"
                ? "প্লাসেন্টা প্রিভিয়া থাকলে গর্ভাবস্থায় যেকোনো ধরনের অস্বাভাবিক রক্তপাতকে গুরুত্বের সঙ্গে নিতে হবে। এ ধরনের উপসর্গ দেখা দিলে দেরি না করে দ্রুত হাসপাতালে এসে চিকিৎসকের পরামর্শ নেওয়া জরুরি।"
                : '"If placenta previa is present, any abnormal bleeding during pregnancy must be taken very seriously. If such symptoms appear, it is crucial to consult a doctor at the hospital immediately without delay."'}
            </blockquote>
            <p className="text-right text-xs font-bold text-blue-950 sm:text-sm">
              — ডা. নূরজাহান মুক্তি, এমবিবিএস, এফসিপিএস (গাইনি এন্ড অবস্)
            </p>
          </div>

          {/* Conclusion / Medical Insight */}
          <div className="border-t border-blue-100 pt-6 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
            <p>
              {lang === "bn"
                ? "চিকিৎসকদের মতে, প্লাসেন্টা প্রিভিয়ার মতো জটিল অবস্থায় সময়মতো রোগ নির্ণয়, পরিকল্পিত চিকিৎসা, প্রয়োজনীয় প্রস্তুতি এবং দক্ষ চিকিৎসা ব্যবস্থাপনা মা ও শিশুর নিরাপত্তায় গুরুত্বপূর্ণ ভূমিকা রাখে।"
                : "According to medical experts, timely diagnosis, planned treatment, necessary preparations, and skilled clinical management in complex conditions like placenta previa play a vital role in ensuring the safety of both mother and child."}
            </p>
          </div>
        </div>

        {/* Footer Back Button */}
        <div className="pt-2 text-center">
          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(30,58,138,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-[0_20px_38px_-8px_rgba(23,37,84,0.65)]"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === "bn" ? "হোম পেজে ফিরে যান" : "Return to Home Page"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
