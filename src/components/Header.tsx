import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarPlus,
  Clock,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { CONTACT, useLang, type Lang } from "../i18n";
import { Monogram } from "./ui";

export function LangSwitch({
  tone = "dark",
  onChange,
}: {
  tone?: "light" | "dark";
  onChange?: () => void;
}) {
  const { lang, setLang, t } = useLang();

  const handle = (code: Lang) => {
    setLang(code);
    onChange?.();
  };

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex shrink-0 items-center rounded-full border p-0.5 ${
        tone === "dark"
          ? "border-white/20 bg-white/10"
          : "border-sky-200 bg-sky-100/90"
      }`}
    >
      {(["en", "bn"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => handle(code)}
            aria-pressed={active}
            title={code === "en" ? "English" : "বাংলা"}
            className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold transition-all duration-300 ${
              active
                ? "bg-white text-blue-950 shadow"
                : "text-blue-100/80 hover:text-white"
            }`}
          >
            {code === "en" ? "EN" : "বাংলা"}
          </button>
        );
      })}
    </div>
  );
}

function BrandLink({
  tone = "dark",
  onClick,
}: {
  tone?: "light" | "dark";
  onClick?: () => void;
}) {
  const { t } = useLang();
  return (
    <a
      href="#home"
      onClick={onClick}
      className="flex min-w-0 items-center gap-2.5"
      aria-label={`${t.brand.name} ${t.brand.alias} — home`}
    >
      <div className="scale-90 origin-left">
        <Monogram tone={tone} />
      </div>
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-[1.05rem] tracking-[-0.01em] text-white sm:text-[1.25rem]">
          {t.brand.name}{" "}
          <span className="hidden text-sm text-blue-200/75 sm:inline">
            {t.brand.alias}
          </span>
        </span>
        <span className="mt-1 block truncate text-[0.46rem] font-semibold uppercase tracking-[0.18em] text-blue-200/70 sm:text-[0.52rem] sm:tracking-[0.22em]">
          {t.brand.tagline}
        </span>
      </span>
    </a>
  );
}

interface HeaderProps {
  currentView?: "home" | "success";
  onNavigate?: (view: "home" | "success", sectionId?: string) => void;
}

export function Header({ currentView = "home", onNavigate }: HeaderProps) {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const topPhones = [
    { display: CONTACT.phoneDisplay, href: CONTACT.phoneHref, mobileOnlyFirst: true },
    { display: "01601874467", href: "tel:+8801601874467", mobileOnlyFirst: false },
  ];

  const navItems = [
    { id: "home", label: t.nav.home, type: "section", target: "home" },
    { id: "about", label: t.nav.about, type: "section", target: "about" },
    { id: "chambers", label: t.nav.chambers, type: "section", target: "chambers" },
    { id: "services", label: t.nav.services, type: "section", target: "services" },
    { id: "stories", label: t.nav.stories, type: "page", target: "success" },
    { id: "faq", label: t.nav.faq, type: "section", target: "faq" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 150);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const handleItemClick = (item: (typeof navItems)[0]) => {
    setOpen(false);
    if (item.type === "page") {
      onNavigate?.("success");
    } else if (currentView !== "home") {
      onNavigate?.("home");
      setTimeout(() => {
        const el = document.getElementById(item.target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById(item.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-blue-950 text-blue-100">
        <div className="shell flex h-9 items-center justify-between gap-2 text-[0.58rem] font-medium uppercase tracking-[0.12em] sm:gap-4 sm:text-[0.6rem] sm:tracking-[0.16em]">
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin className="h-3 w-3 text-sky-300" aria-hidden="true" />
            {t.topbar.location}
          </span>
          <span className="flex min-w-0 items-center gap-1 whitespace-nowrap">
            <Clock className="h-3 w-3 shrink-0 text-sky-300" aria-hidden="true" />
            <span className="truncate sm:hidden">{t.topbar.hoursShort}</span>
            <span className="hidden sm:inline">{t.topbar.hours}</span>
          </span>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Phone className="h-3 w-3 shrink-0 text-sky-300" aria-hidden="true" />
            {topPhones.map((phone, idx) => (
              <span
                key={phone.href}
                className={`${
                  phone.mobileOnlyFirst ? "inline-flex" : "hidden sm:inline-flex"
                } items-center gap-2 sm:gap-3`}
              >
                {idx > 0 && <span className="text-white/30">|</span>}
                <a
                  href={phone.href}
                  className="whitespace-nowrap text-white transition hover:text-sky-200"
                >
                  {phone.display}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Blue Floating Header */}
      <header className="fixed inset-x-0 top-9 z-50 flex justify-center px-3 pt-2.5 transition-all duration-500 sm:px-4 sm:pt-3">
        <div
          className={`flex items-center justify-between gap-2 border border-blue-400/20 bg-blue-900/95 text-white backdrop-blur-md transition-all duration-500 ease-in-out ${
            scrolled
              ? "w-full max-w-4xl rounded-full px-4 py-2 shadow-[0_20px_50px_rgba(23,37,84,0.35)] sm:px-6 sm:py-2.5"
              : "w-full max-w-7xl rounded-2xl px-4 py-2.5 shadow-xl sm:px-6 sm:py-3.5"
          }`}
        >
          <BrandLink onClick={() => onNavigate?.("home")} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-blue-100/90 lg:flex"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`cursor-pointer border-none bg-transparent py-1 transition-colors hover:text-white ${
                  item.type === "page" && currentView === "success"
                    ? "font-bold text-white underline underline-offset-4"
                    : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LangSwitch tone="dark" />
            <button
              type="button"
              onClick={() => {
                onNavigate?.("home");
                setTimeout(() => {
                  document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-blue-950 shadow transition hover:bg-blue-50"
            >
              <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.book}
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <LangSwitch tone="dark" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t.common.openMenu}
              className="relative grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <span className="flex flex-col gap-[4px]" aria-hidden="true">
                <span className="block h-[1.5px] w-4 rounded-full bg-current" />
                <span className="block h-[1.5px] w-3 rounded-full bg-current" />
                <span className="block h-[1.5px] w-4 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-blue-950 text-white lg:hidden"
          >
            <div className="relative flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-8">
              <BrandLink
                tone="dark"
                onClick={() => {
                  onNavigate?.("home");
                  setOpen(false);
                }}
              />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                aria-label={t.common.close}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-5 pt-6 sm:px-8">
              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <li key={item.id} className="border-b border-white/10 pb-3">
                    <button
                      type="button"
                      onClick={() => handleItemClick(item)}
                      className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent text-left font-display text-xl text-blue-50 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-blue-300" />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-white/15 p-5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.("home");
                  setTimeout(() => {
                    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-blue-950 shadow"
              >
                <CalendarPlus className="h-4 w-4" />
                {t.nav.book}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
