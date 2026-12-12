import React, { useState, useEffect } from "react";
import {
  User,
  Phone,
  MapPin,
  HeartHandshake,
  Calendar,
  Stethoscope,
  CreditCard,
  Hash,
  Copy,
  Check,
  Printer,
  CheckCircle2,
  ArrowLeft,
  MessageCircle,
  Send,
} from "lucide-react";
import { useLang } from "../i18n";

interface ReceiptData {
  serialNo: number;
  date: string;
  type: "general" | "project";
  patientName: string;
  age: string;
  guardianName: string;
  mobile: string;
  address: string;
  chamber: string;
  preferredDate: string;
  problem: string;
  paymentMethod: string;
  trxId: string;
  advancePaid: number;
}

const SERIAL_STORAGE_PREFIX = "dr_nurjahan_patient_serial_daily_v1";
const DOCTOR_WHATSAPP_NUMBER = "8801601874467";
const BKASH_NUMBER = "01621874587";
const PROJECT_ADVANCE_AMOUNT = 2000;

function getTodayDateKey(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function getSerialStorageKey(dateKey: string, chamber?: string): string {
  const safeDate =
    dateKey && dateKey.trim() ? dateKey.trim() : getTodayDateKey();
  const safeChamber = chamber ? chamber.trim() : "default";
  return `${SERIAL_STORAGE_PREFIX}_${safeDate}_${safeChamber}`;
}

function readSerialFromStorage(storageKey: string): number {
  const saved = localStorage.getItem(storageKey);
  const parsed = saved ? parseInt(saved, 10) : 1;
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

function formatBdPhoneForWhatsApp(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("880")) return digits;
  if (digits.startsWith("0")) return `88${digits}`;
  return `880${digits}`;
}

export function Booking() {
  const { lang } = useLang();

  const [activeTab, setActiveTab] = useState<"general" | "project">("general");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    guardianName: "",
    mobile: "",
    address: "",
    chamber: "ইবনে সিনা হাসপাতাল (দড়াটানা)",
    preferredDate: "",
    problem: "",
    paymentMethod: "bkash",
    trxId: "",
  });

  const activeSerialKey = getSerialStorageKey(
    activeTab === "general" ? formData.preferredDate : getTodayDateKey(),
    activeTab === "general" ? formData.chamber : "normal_delivery_project"
  );

  const [nextSerialNo, setNextSerialNo] = useState<number>(() =>
    readSerialFromStorage(activeSerialKey)
  );

  useEffect(() => {
    setNextSerialNo(readSerialFromStorage(activeSerialKey));
  }, [activeSerialKey]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const buildPatientMessage = (data: ReceiptData) => {
    const rawText =
      data.type === "general"
        ? lang === "bn"
          ? `আসসালামু আলাইকুম ${data.patientName},\nডাঃ নূর জাহান (মুক্তি)-এর চেম্বারে আপনার সিরিয়াল অনুরোধ গ্রহণ করা হয়েছে।\nসিরিয়াল নম্বর: ${data.serialNo}\nচেম্বার: ${data.chamber}\nতারিখ: ${data.preferredDate}\nযোগাযোগ: 01926-576245 / 01601874467`
          : `Assalamu Alaikum ${data.patientName},\nYour appointment request with Dr. Nurjahan (Mukti) has been recorded.\nSerial No: ${data.serialNo}\nChamber: ${data.chamber}\nDate: ${data.preferredDate}\nContact: 01926-576245 / 01601874467`
        : lang === "bn"
        ? `আসসালামু আলাইকুম ${data.patientName},\nNormal Delivery Project-এ আপনার রেজিস্ট্রেশন সম্পন্ন হয়েছে।\nসিরিয়াল নম্বর: ${data.serialNo}\n${
            data.paymentMethod === "bkash"
              ? `বিকাশ: ${BKASH_NUMBER} (TrxID: ${data.trxId})\nঅ্যাডভান্স: ২,০০০ টাকা\n`
              : `পেমেন্ট: চেম্বারে ক্যাশ (২,০০০ টাকা অ্যাডভান্স প্রযোজ্য)\n`
          }যোগাযোগ: 01926-576245 / 01601874467`
        : `Assalamu Alaikum ${data.patientName},\nYour Normal Delivery Project registration is recorded.\nSerial No: ${data.serialNo}\n${
            data.paymentMethod === "bkash"
              ? `bKash: ${BKASH_NUMBER} (TrxID: ${data.trxId})\nAdvance: 2,000 BDT\n`
              : `Payment: Cash at Chamber (2,000 BDT Advance applicable)\n`
          }Contact: 01926-576245 / 01601874467`;

    return encodeURIComponent(rawText);
  };

  const buildDoctorMessage = (data: ReceiptData) => {
    const rawText =
      data.type === "general"
        ? lang === "bn"
          ? `সাধারণ চেম্বার সিরিয়াল অনুরোধ\n\n` +
            `সিরিয়াল নম্বর: ${data.serialNo}\n` +
            `1. রোগীর নাম: ${data.patientName}\n` +
            `2. বয়স: ${data.age}\n` +
            `3. মোবাইল নম্বর: ${data.mobile}\n` +
            `4. ঠিকানা: ${data.address || "দেওয়া হয়নি"}\n` +
            `5. চেম্বার: ${data.chamber}\n` +
            `6. পছন্দের তারিখ: ${data.preferredDate}\n` +
            `ফি: চেম্বারে সরাসরি পরিশোধযোগ্য (অ্যাডভান্স প্রযোজ্য নয়)`
          : `General Chamber Appointment Request\n\n` +
            `Serial No: ${data.serialNo}\n` +
            `1. Patient Name: ${data.patientName}\n` +
            `2. Age: ${data.age}\n` +
            `3. Mobile: ${data.mobile}\n` +
            `4. Address: ${data.address || "N/A"}\n` +
            `5. Chamber: ${data.chamber}\n` +
            `6. Preferred Date: ${data.preferredDate}\n` +
            `Fee: Payable at Chamber (No Advance Required)`
        : lang === "bn"
        ? `Normal Delivery Project - রেজিস্ট্রেশন অনুরোধ\n\n` +
          `সিরিয়াল নম্বর: ${data.serialNo}\n` +
          `1. রোগীর নাম: ${data.patientName}\n` +
          `2. বয়স: ${data.age}\n` +
          `3. স্বামী/অভিভাবকের নাম: ${data.guardianName}\n` +
          `4. মোবাইল নম্বর: ${data.mobile}\n` +
          `5. ঠিকানা: ${data.address}\n` +
          (data.paymentMethod === "bkash"
            ? `পেমেন্ট মাধ্যম: বিকাশ (bKash Personal - ${BKASH_NUMBER})\nঅ্যাডভান্স পরিশোধিত: ২,০০০ টাকা (ফিক্সড)\nTransaction ID: ${data.trxId}`
            : `পেমেন্ট মাধ্যম: চেম্বারে সরাসরি ক্যাশ (২,০০০ টাকা অ্যাডভান্স প্রযোজ্য)`)
        : `Normal Delivery Project - Registration Request\n\n` +
          `Serial No: ${data.serialNo}\n` +
          `1. Patient Name: ${data.patientName}\n` +
          `2. Age: ${data.age}\n` +
          `3. Guardian Name: ${data.guardianName}\n` +
          `4. Mobile: ${data.mobile}\n` +
          `5. Address: ${data.address}\n` +
          (data.paymentMethod === "bkash"
            ? `Payment Method: bKash Personal (${BKASH_NUMBER})\nAdvance Paid: 2,000 BDT (Fixed)\nTransaction ID: ${data.trxId}`
            : `Payment Method: Pay Cash at Chamber (2,000 BDT Advance applicable)`);

    return encodeURIComponent(rawText);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const currentKey = getSerialStorageKey(
      activeTab === "general" ? formData.preferredDate : getTodayDateKey(),
      activeTab === "general" ? formData.chamber : "normal_delivery_project"
    );
    const assignedSerial = readSerialFromStorage(currentKey);
    const today = new Date().toLocaleDateString("en-GB");
    const isProjectBkash =
      activeTab === "project" && formData.paymentMethod === "bkash";

    const payloadData = {
      serialNo: assignedSerial,
      receiptNo: String(assignedSerial),
      date: today,
      type: activeTab,
      patientName: formData.patientName,
      age: formData.age,
      guardianName: activeTab === "project" ? formData.guardianName : "",
      phone: formData.mobile,
      mobile: formData.mobile,
      address: formData.address,
      chamber:
        activeTab === "general" ? formData.chamber : "Normal Delivery Project",
      preferredDate: activeTab === "general" ? formData.preferredDate : "",
      problem: formData.problem,
      paymentMethod: activeTab === "general" ? "none" : formData.paymentMethod,
      trxId: formData.trxId.toUpperCase(),
      advancePaid: isProjectBkash ? PROJECT_ADVANCE_AMOUNT : 0,
    };

    try {
      const apiUrl = "https://www.drnurjahanmukti.com/api/appointments";
      const apiResponse = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payloadData),
      });

      const apiResult = await apiResponse.json();
      if (!apiResult.success) {
        console.error("Database save warning:", apiResult.error);
      }
    } catch (err) {
      console.error("Backend connection error:", err);
    } finally {
      setLoading(false);
    }

    const generatedReceipt: ReceiptData = {
      serialNo: assignedSerial,
      date: today,
      type: activeTab,
      patientName: formData.patientName,
      age: formData.age,
      guardianName: formData.guardianName,
      mobile: formData.mobile,
      address: formData.address,
      chamber:
        activeTab === "general" ? formData.chamber : "Normal Delivery Project",
      preferredDate: formData.preferredDate,
      problem: formData.problem,
      paymentMethod: activeTab === "general" ? "none" : formData.paymentMethod,
      trxId: formData.trxId.toUpperCase(),
      advancePaid: isProjectBkash ? PROJECT_ADVANCE_AMOUNT : 0,
    };

    const nextCount = assignedSerial + 1;
    localStorage.setItem(currentKey, String(nextCount));
    setNextSerialNo(nextCount);
    setReceipt(generatedReceipt);

    const doctorWaUrl = `https://wa.me/${DOCTOR_WHATSAPP_NUMBER}?text=${buildDoctorMessage(
      generatedReceipt
    )}`;
    window.open(doctorWaUrl, "_blank", "noopener,noreferrer");
  };

  const receiptItems = receipt
    ? [
        {
          no: 1,
          label: lang === "bn" ? "রোগীর নাম:" : "Patient Name:",
          value: receipt.patientName,
          bold: true,
        },
        {
          no: 2,
          label: lang === "bn" ? "বয়স:" : "Age:",
          value: receipt.age,
        },
        ...(receipt.type === "project"
          ? [
              {
                no: 3,
                label:
                  lang === "bn"
                    ? "স্বামী / অভিভাবকের নাম:"
                    : "Husband / Guardian Name:",
                value: receipt.guardianName || "N/A",
              },
            ]
          : []),
        {
          no: receipt.type === "project" ? 4 : 3,
          label: lang === "bn" ? "মোবাইল নম্বর:" : "Mobile Number:",
          value: receipt.mobile,
        },
        {
          no: receipt.type === "project" ? 5 : 4,
          label: lang === "bn" ? "ঠিকানা:" : "Address:",
          value: receipt.address || "N/A",
        },
        ...(receipt.type === "general"
          ? [
              {
                no: 5,
                label: lang === "bn" ? "নির্বাচিত চেম্বার:" : "Chamber:",
                value: receipt.chamber,
              },
              {
                no: 6,
                label: lang === "bn" ? "পছন্দের তারিখ:" : "Preferred Date:",
                value: receipt.preferredDate,
              },
            ]
          : []),
      ]
    : [];

  const patientWhatsAppDigits = receipt
    ? formatBdPhoneForWhatsApp(receipt.mobile)
    : "";
  const patientWhatsAppUrl =
    receipt && patientWhatsAppDigits
      ? `https://wa.me/${patientWhatsAppDigits}?text=${buildPatientMessage(
          receipt
        )}`
      : "";
  const doctorWhatsAppDirectUrl = receipt
    ? `https://wa.me/${DOCTOR_WHATSAPP_NUMBER}?text=${buildDoctorMessage(
        receipt
      )}`
    : "";

  return (
    <section
      id="book"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-blue-50/45 via-white to-blue-50/35 py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden="true"
      />

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-receipt, #printable-receipt * {
            visibility: visible;
          }
          #printable-receipt {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
            border: 2px solid #1e3a8a !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="shell relative mx-auto max-w-4xl">
        {receipt ? (
          <div className="space-y-6">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-950 shadow-[0_10px_24px_-8px_rgba(23,37,84,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-blue-900 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {lang === "bn" ? "নতুন বুকিং করুন" : "Back to Booking Form"}
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {patientWhatsAppUrl && (
                  <a
                    href={patientWhatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_26px_-8px_rgba(22,163,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-95 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {lang === "bn"
                      ? `রোগীর নম্বরে WhatsApp (${receipt.mobile})`
                      : `WhatsApp Patient (${receipt.mobile})`}
                  </a>
                )}

                <a
                  href={doctorWhatsAppDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_26px_-8px_rgba(4,120,87,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-800 sm:text-sm"
                >
                  <Send className="h-4 w-4" />
                  {lang === "bn"
                    ? "ডাক্তারের WhatsApp-এ পাঠান"
                    : "Send to Doctor WhatsApp"}
                </a>

                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-900 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(30,58,138,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-[0_20px_38px_-8px_rgba(23,37,84,0.65)] sm:text-sm"
                >
                  <Printer className="h-4 w-4" />
                  {lang === "bn"
                    ? "সিরিয়াল PDF ডাউনলোড করুন"
                    : "Download Serial PDF"}
                </button>
              </div>
            </div>

            <div
              id="printable-receipt"
              className="overflow-hidden rounded-[26px] border border-blue-200 bg-white shadow-[0_24px_60px_-15px_rgba(23,37,84,0.28)] transition-all duration-500"
            >
              <div className="flex flex-col items-center justify-between gap-4 border-b-4 border-amber-400 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 p-6 text-white sm:flex-row sm:p-8">
                <div className="text-center sm:text-left">
                  <span className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-[0.72rem] font-bold uppercase tracking-widest text-white">
                    {receipt.type === "project"
                      ? "Normal Delivery Project — Advance Receipt"
                      : "Chamber Appointment — Serial Receipt"}
                  </span>
                  <h2 className="font-display text-2xl font-bold sm:text-3xl">
                    {lang === "bn"
                      ? "ডাঃ নূর জাহান (মুক্তি)"
                      : "Dr. Nurjahan (Mukti)"}
                  </h2>
                  <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                    {lang === "bn"
                      ? "এম.বি.বি.এস, বি.সি.এস (স্বাস্থ্য), এফ.সি.পি.এস (গাইনী এন্ড অব্স), ল্যাপারোস্কোপিক সার্জন"
                      : "MBBS, BCS (Health), FCPS (Obs & Gynae), Laparoscopic Surgeon"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/25 bg-white/15 px-5 py-3 text-center backdrop-blur-sm sm:text-right">
                  <p className="text-[0.68rem] uppercase tracking-wider text-blue-100">
                    {lang === "bn" ? "সিরিয়াল নম্বর" : "Serial No"}
                  </p>
                  <p className="font-mono text-3xl font-bold text-amber-300">
                    {receipt.serialNo}
                  </p>
                  <p className="mt-0.5 text-xs text-blue-100">
                    Date: {receipt.date}
                  </p>
                </div>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-bold text-emerald-950 sm:text-base">
                        {receipt.type === "general"
                          ? lang === "bn"
                            ? `চেম্বার সিরিয়াল কনফার্মেশন স্লিপ (সিরিয়াল #${receipt.serialNo})`
                            : `Chamber Appointment Confirmation Slip (Serial #${receipt.serialNo})`
                          : receipt.paymentMethod === "bkash"
                          ? lang === "bn"
                            ? `অ্যাডভান্স পেমেন্ট কনফার্মড (সিরিয়াল #${receipt.serialNo} · ২,০০০ টাকা ফিক্সড)`
                            : `Advance Payment Confirmed (Serial #${receipt.serialNo} · 2,000 BDT Fixed)`
                          : lang === "bn"
                          ? `নরমাল ডেলিভারি প্রজেক্ট বুকিং স্লিপ (সিরিয়াল #${receipt.serialNo})`
                          : `Normal Delivery Project Booking Slip (Serial #${receipt.serialNo})`}
                      </p>
                      <p className="text-xs text-emerald-800 sm:text-sm">
                        {lang === "bn"
                          ? "রিসিপ্টের PDF সেভ/প্রিন্ট করুন এবং চেম্বারে আসার সময় সাথে রাখুন।"
                          : "Save/print this serial PDF and bring it when visiting the chamber."}
                      </p>
                    </div>
                  </div>
                  {receipt.type === "project" &&
                    receipt.paymentMethod === "bkash" && (
                      <span className="shrink-0 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase text-white">
                        PAID ৳2,000
                      </span>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 border-y border-blue-100 py-5 text-sm sm:grid-cols-2">
                  {receiptItems.map((item) => (
                    <div key={item.no} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-900/10 font-mono text-xs font-bold text-blue-950">
                        {item.no}
                      </span>
                      <div>
                        <span className="block text-xs text-slate-500">
                          {item.label}
                        </span>
                        <span
                          className={
                            item.bold
                              ? "text-base font-bold text-blue-950"
                              : "font-semibold text-slate-800"
                          }
                        >
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 text-sm">
                  {receipt.type === "general" ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          {lang === "bn"
                            ? "অ্যাডভান্স পেমেন্ট:"
                            : "Advance Payment:"}
                        </span>
                        <span className="font-bold text-emerald-700">
                          {lang === "bn"
                            ? "প্রযোজ্য নয় (০ টাকা)"
                            : "Not Required (0 BDT)"}
                        </span>
                      </div>
                      <p className="pt-1 text-xs leading-relaxed text-slate-600">
                        *{" "}
                        {lang === "bn"
                          ? "নোট: সাধারণ চেম্বার সিরিয়ালের জন্য কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই। ভিজিট ফি সরাসরি চেম্বারে পরিশোধ করবেন।"
                          : "Note: No advance payment is required for a general chamber appointment. Consultation fee is payable directly at the chamber."}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          {lang === "bn"
                            ? "পেমেন্ট মাধ্যম:"
                            : "Payment Method:"}
                        </span>
                        <span className="font-bold text-blue-950">
                          {receipt.paymentMethod === "bkash"
                            ? `bKash Personal (${BKASH_NUMBER})`
                            : lang === "bn"
                            ? "চেম্বারে ক্যাশ প্রদান"
                            : "Cash at Chamber"}
                        </span>
                      </div>

                      {receipt.paymentMethod === "bkash" && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-slate-600">
                              {lang === "bn"
                                ? "বিকাশ Transaction ID (TrxID):"
                                : "bKash Transaction ID (TrxID):"}
                            </span>
                            <span className="font-mono font-bold text-pink-700">
                              {receipt.trxId}
                            </span>
                          </div>
                          <div className="flex justify-between border-t border-blue-100 pt-2 text-base">
                            <span className="font-bold text-blue-950">
                              {lang === "bn"
                                ? "অগ্রিম পরিশোধিত (Fixed Advance):"
                                : "Fixed Advance Paid:"}
                            </span>
                            <span className="font-bold text-emerald-700">
                              ২,০০০ টাকা (2,000 BDT)
                            </span>
                          </div>
                        </>
                      )}

                      <p className="pt-2 text-xs leading-relaxed text-slate-600">
                        *{" "}
                        {lang === "bn"
                          ? "নোট: পরিশোধিত ২,০০০ টাকা অগ্রিম ফি মূল ডেলিভারি খরচ থেকে কর্তনযোগ্য। অবশিষ্ট টাকা চেম্বারে/হাসপাতালে পরিশোধ করতে হবে।"
                          : "Note: The 2,000 BDT fixed advance payment is deductible from the total delivery cost. Remaining balance is payable at the chamber/hospital."}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-4 text-xs text-slate-600 sm:flex-row">
                  <div>
                    <p className="font-semibold text-blue-950">
                      {lang === "bn"
                        ? "যোগাযোগ ও সিরিয়াল:"
                        : "Chamber Contact:"}
                    </p>
                    <p>01926-576245 · 01601874467</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <div className="mx-auto mb-1 w-36 border-b border-dashed border-blue-950/40 sm:ml-auto" />
                    <p>
                      {lang === "bn"
                        ? "কর্তৃপক্ষের স্বাক্ষর (চেম্বার ভেরিফিকেশন)"
                        : "Authorized Signature (Chamber Verification)"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8 flex justify-center">
              <div className="inline-flex rounded-2xl border border-blue-200/80 bg-white/90 p-1.5 shadow-[0_12px_28px_-10px_rgba(23,37,84,0.16)]">
                <button
                  type="button"
                  onClick={() => setActiveTab("general")}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                    activeTab === "general"
                      ? "bg-blue-900 text-white shadow-[0_10px_22px_-8px_rgba(30,58,138,0.55)]"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-950"
                  }`}
                >
                  <Stethoscope className="h-4 w-4" />
                  {lang === "bn"
                    ? "সাধারণ চেম্বার সিরিয়াল"
                    : "General Appointment"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("project")}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                    activeTab === "project"
                      ? "bg-blue-900 text-white shadow-[0_10px_22px_-8px_rgba(30,58,138,0.55)]"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-950"
                  }`}
                >
                  <HeartHandshake className="h-4 w-4" />
                  {lang === "bn"
                    ? "নরমাল ডেলিভারি প্রজেক্ট"
                    : "Normal Delivery Project"}
                </button>
              </div>
            </div>

            <div className="group overflow-hidden rounded-[28px] border border-blue-200/80 bg-white shadow-[0_22px_56px_-15px_rgba(23,37,84,0.22)] transition-all duration-500 hover:border-blue-300 hover:shadow-[0_28px_68px_-15px_rgba(30,58,138,0.3)]">
              <div
                className={`relative overflow-hidden p-6 text-center text-white transition-colors sm:p-8 ${
                  activeTab === "project"
                    ? "bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800"
                    : "bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900"
                }`}
              >
                <span className="mb-2 inline-block rounded-full bg-white/15 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-widest text-white">
                  {activeTab === "project"
                    ? lang === "bn"
                      ? "স্পেশাল প্রজেক্ট কার্ড"
                      : "Special Project Card"
                    : lang === "bn"
                    ? "ডাক্তার সিরিয়াল ফর্ম (অ্যাডভান্স ছাড়াই)"
                    : "Doctor Appointment Form (No Advance)"}
                </span>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  {activeTab === "project"
                    ? "Normal Delivery Project"
                    : lang === "bn"
                    ? "রোগী দেখার চেম্বার সিরিয়াল"
                    : "Chamber Consultation Booking"}
                </h2>
                <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                  {lang === "bn"
                    ? "বিশেষজ্ঞ গাইনোকোলজিস্ট — ডাঃ নূর জাহান (মুক্তি)"
                    : "Specialist Gynecologist — Dr. Nurjahan (Mukti)"}
                </p>
                <p className="mt-2 font-mono text-xs font-semibold text-amber-200 sm:text-sm">
                  {lang === "bn"
                    ? `পরবর্তী সিরিয়াল নম্বর: ${nextSerialNo}`
                    : `Next Serial No: ${nextSerialNo}`}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-10">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="space-y-2 sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                      {lang === "bn" ? "1. রোগীর নাম *" : "1. Patient Name *"}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                      <input
                        type="text"
                        name="patientName"
                        required
                        placeholder={
                          lang === "bn"
                            ? "রোগীর নাম লিখুন"
                            : "Enter patient name"
                        }
                        value={formData.patientName}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                      {lang === "bn" ? "2. বয়স *" : "2. Age *"}
                    </label>
                    <input
                      type="text"
                      name="age"
                      required
                      placeholder={lang === "bn" ? "যেমন: ২৫" : "e.g., 25"}
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                    />
                  </div>
                </div>

                {activeTab === "project" && (
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                      {lang === "bn"
                        ? "3. স্বামী / অভিভাবকের নাম *"
                        : "3. Husband / Guardian Name *"}
                    </label>
                    <div className="relative">
                      <HeartHandshake className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                      <input
                        type="text"
                        name="guardianName"
                        required
                        placeholder={
                          lang === "bn"
                            ? "স্বামী বা অভিভাবকের নাম"
                            : "Enter guardian name"
                        }
                        value={formData.guardianName}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                      {activeTab === "project"
                        ? lang === "bn"
                          ? "4. মোবাইল নম্বর (WhatsApp) *"
                          : "4. Mobile Number (WhatsApp) *"
                        : lang === "bn"
                        ? "3. মোবাইল নম্বর (WhatsApp) *"
                        : "3. Mobile Number (WhatsApp) *"}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                      <input
                        type="tel"
                        name="mobile"
                        required
                        placeholder="01601874467"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                      {activeTab === "project"
                        ? lang === "bn"
                          ? "5. সম্পূর্ণ ঠিকানা *"
                          : "5. Full Address *"
                        : lang === "bn"
                        ? "4. ঠিকানা"
                        : "4. Address"}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                      <input
                        type="text"
                        name="address"
                        required={activeTab === "project"}
                        placeholder={
                          lang === "bn"
                            ? "গ্রাম/থানা/জেলা লিখুন"
                            : "Enter village/thana/district"
                        }
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                      />
                    </div>
                  </div>
                </div>

                {activeTab === "general" ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                        {lang === "bn"
                          ? "5. চেম্বার নির্বাচন করুন *"
                          : "5. Select Chamber *"}
                      </label>
                      <select
                        name="chamber"
                        value={formData.chamber}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                      >
                        <option value="ইবনে সিনা হাসপাতাল (দড়াটানা)">
                          {lang === "bn"
                            ? "ইবনে সিনা হাসপাতাল (দড়াটানা)"
                            : "Ibn Sina Hospital (Doratana)"}
                        </option>
                        <option value="যশোর জেনারেল হাসপাতাল রোড">
                          {lang === "bn"
                            ? "যশোর জেনারেল হাসপাতাল রোড"
                            : "Jashore General Hospital Road"}
                        </option>
                        <option value="অনলাইন / টেলিহেলথ পরামর্শ">
                          {lang === "bn"
                            ? "অনলাইন / টেলিহেলথ পরামর্শ"
                            : "Online / Telehealth Consultation"}
                        </option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                        {lang === "bn"
                          ? "6. পছন্দের তারিখ *"
                          : "6. Preferred Date *"}
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                        <input
                          type="date"
                          name="preferredDate"
                          required
                          value={formData.preferredDate}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-950 sm:text-sm">
                        {lang === "bn"
                          ? "অগ্রিম পেমেন্ট (Fixed Advance: ২,০০০ টাকা)"
                          : "Advance Payment (Fixed Advance: 2,000 BDT)"}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-blue-900 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            {lang === "bn"
                              ? `বিকাশ নম্বর কপি (${BKASH_NUMBER})`
                              : `Copy bKash (${BKASH_NUMBER})`}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-blue-950/80">
                          {lang === "bn" ? "পেমেন্ট মাধ্যম" : "Payment Method"}
                        </label>
                        <div className="relative">
                          <CreditCard className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                          <select
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-blue-900 focus:outline-none"
                          >
                            <option value="bkash">
                              {lang === "bn"
                                ? `বিকাশ পার্সোনাল (${BKASH_NUMBER})`
                                : `bKash Personal (${BKASH_NUMBER})`}
                            </option>
                            <option value="cash">
                              {lang === "bn"
                                ? "চেম্বারে সরাসরি ক্যাশ"
                                : "Cash at Chamber"}
                            </option>
                          </select>
                        </div>
                      </div>

                      {formData.paymentMethod === "bkash" && (
                        <div className="space-y-2">
                          <label className="block text-xs font-semibold text-blue-950/80">
                            {lang === "bn"
                              ? "বিকাশ Transaction ID (TrxID) *"
                              : "bKash Transaction ID (TrxID) *"}
                          </label>
                          <div className="relative">
                            <Hash className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-800/70" />
                            <input
                              type="text"
                              name="trxId"
                              required
                              placeholder={
                                lang === "bn"
                                  ? "যেমন: 8N7A6B5C4D"
                                  : "e.g., 8N7A6B5C4D"
                              }
                              value={formData.trxId}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-blue-200 bg-white py-3 pl-10 pr-4 font-mono text-sm uppercase text-slate-800 focus:border-blue-900 focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-blue-950/80">
                    {lang === "bn"
                      ? "সমস্যা বা অতিরিক্ত নোট (ঐচ্ছিক)"
                      : "Symptoms or Additional Notes (Optional)"}
                  </label>
                  <textarea
                    name="problem"
                    rows={3}
                    placeholder={
                      lang === "bn"
                        ? "সংক্ষেপে আপনার সমস্যা বা প্রশ্ন লিখুন..."
                        : "Briefly describe your concern or note..."
                    }
                    value={formData.problem}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-[0_6px_18px_-10px_rgba(23,37,84,0.16)] transition-all duration-300 focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10"
                  />
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-6 sm:flex-row">
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {lang === "bn"
                      ? "ফর্ম জমা দিলে সিরিয়াল স্লিপ তৈরি হবে এবং WhatsApp-এ বার্তা পাঠানোর অপশন পাবেন।"
                      : "Submitting generates a serial receipt and opens WhatsApp confirmation."}
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-900 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(30,58,138,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-[0_20px_38px_-8px_rgba(23,37,84,0.65)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {loading
                      ? lang === "bn"
                        ? "জমা হচ্ছে..."
                        : "Submitting..."
                      : activeTab === "project"
                      ? lang === "bn"
                        ? "প্রজেক্ট রেজিস্ট্রেশন সম্পন্ন করুন"
                        : "Complete Project Registration"
                      : lang === "bn"
                      ? "সিরিয়াল কনফার্ম করুন"
                      : "Confirm Appointment"}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
