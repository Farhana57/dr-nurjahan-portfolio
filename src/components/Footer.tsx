import {
  ArrowUpRight,
  Clock,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { CONTACT, useLang } from "../i18n";
import { LangSwitch } from "./Header";
import { Monogram } from "./ui";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const serialNumber = "01926-576245";
  const serialHref = "tel:+8801926576245";
  const whatsappNumber = "01601874467";
  const whatsappUrl = `https://wa.me/8801601874467?text=${encodeURIComponent(
    t.floating.whatsappMessage
  )}`;
  const doctorEmail = "nurjahanmukti67@gmail.com";

  const links = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "chambers", label: t.nav.chambers },
    { id: "services", label: t.nav.services },
    { id: "stories", label: t.nav.stories },
    { id: "faq", label: t.nav.faq },
    { id: "book", label: t.nav.book },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-blue-800/60 bg-blue-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-700/25 blur-[100px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1.1fr_1fr] lg:gap-8 lg:py-16">
          <div>
            <a
              href="#home"
              className="flex items-center gap-3"
              aria-label={`${t.brand.name} ${t.brand.alias} — home`}
            >
              <Monogram tone="dark" />
              <span className="leading-none">
                <span className="block font-display text-[1.4rem] tracking-[-0.01em] text-white">
                  {t.brand.name}{" "}
                  <span className="text-blue-200/65">{t.brand.alias}</span>
                </span>
                <span className="mt-1.5 block text-[0.54rem] font-semibold uppercase tracking-[0.24em] text-blue-200/60">
                  {t.brand.tagline}
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-xs text-[0.78rem] leading-[1.9] text-blue-100/75">
              {t.footer.blurb}
            </p>

            <a
              href="#book"
              className="mt-6 inline-flex items-center gap-2 border-b border-blue-300/35 pb-1 text-[0.72rem] font-semibold text-white transition hover:border-sky-300 hover:text-sky-200"
            >
              {t.nav.book}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-blue-200/65">
              {t.footer.exploreTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group inline-flex items-center gap-2 text-[0.78rem] text-blue-100/80 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-sky-300 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-blue-200/65">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-[0.76rem] text-blue-100/80">
              <li>
                <a
                  href={serialHref}
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{serialNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>WhatsApp: {whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/share/1AGt6Xgbd7/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <Facebook className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>ডাঃ নুরজাহান মুক্তি</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${doctorEmail}`}
                  className="flex items-start gap-2.5 break-all transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{doctorEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailHref}
                  className="flex items-start gap-2.5 break-all transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{t.chambers.cards[0]?.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-blue-200/65">
              Serial & WhatsApp
            </h3>
            <div className="mt-5 space-y-1.5 text-[0.78rem] text-blue-100/80">
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Serial: {serialNumber}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>WhatsApp: {whatsappNumber}</span>
              </p>
              <p className="pl-[1.4rem] text-[0.68rem] text-blue-200/60">
                {t.footer.closed}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-blue-400/20 bg-blue-900/50 p-3.5">
              <p className="flex items-start gap-2 text-[0.66rem] leading-relaxed text-blue-100/75">
                <ShieldAlert className="mt-px h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{t.footer.emergency}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Developer Credit & Copyright Section */}
        <div className="border-t border-blue-800/70 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.65rem] text-blue-200/65">
              © {year} {t.brand.name} {t.brand.alias}. {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <LangSwitch tone="dark" />
            </div>
          </div>

          {/* UpToTechSyl Developer Credit & Links */}
          <div className="mt-4 flex flex-col gap-3 border-t border-blue-800/50 pt-4 text-[0.7rem] text-blue-100/75 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                Developed by{" "}
                <a
                  href="https://farhanacom.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-sky-300 transition hover:underline"
                >
                  Farhana Khatun
                </a>
              </span>
              <span className="text-blue-300/40">|</span>
              <span>
                Powered by{" "}
                <a
                  href="https://uptotechsyl.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-sky-300 transition hover:underline"
                >
                  UptoTechSyl
                </a>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[0.68rem]">
              <a
                href="mailto:contact@uptotechsyl.com"
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3 w-3 text-sky-300" />
                Email: contact@uptotechsyl.com
              </a>
            </div>
          </div>

          <p className="mt-3 max-w-3xl text-[0.6rem] leading-relaxed text-blue-200/55">
            {t.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
