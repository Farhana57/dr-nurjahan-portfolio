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
      className="py-16 bg-gradient-to-b from-mist/50 to-white"
    >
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

      <div className="shell max-w-4xl mx-auto">
        {receipt ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 no-print">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:underline"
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
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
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
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" />
                  {lang === "bn"
                    ? "ডাক্তারের WhatsApp-এ পাঠান"
                    : "Send to Doctor WhatsApp"}
                </a>

                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="btn btn-primary px-5 py-2.5 shadow-md"
                >
                  <Printer className="h-4 w-4 mr-2" />
                  {lang === "bn"
                    ? "সিরিয়াল PDF ডাউনলোড করুন"
                    : "Download Serial PDF"}
                </button>
              </div>
            </div>

            <div
              id="printable-receipt"
              className="bg-white rounded-[24px] border-2 border-royal/30 shadow-2xl overflow-hidden"
            >
              <div className="bg-royal text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-amber-400">
                <div className="text-center sm:text-left">
                  <span className="inline-block bg-white/20 text-white text-[0.7rem] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                    {receipt.type === "project"
                      ? "Normal Delivery Project — Advance Receipt"
                      : "Chamber Appointment — Serial Receipt"}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold">
                    {lang === "bn"
                      ? "ডাঃ নূর জাহান (মুক্তি)"
                      : "Dr. Nurjahan (Mukti)"}
                  </h2>
                  <p className="text-xs text-white/85 mt-1">
                    {lang === "bn"
                      ? "এম.বি.বি.এস, বি.সি.এস (স্বাস্থ্য), এফ.সি.পি.এস (গাইনী এন্ড অব্স), ল্যাপারোস্কোপিক সার্জন"
                      : "MBBS, BCS (Health), FCPS (Obs & Gynae), Laparoscopic Surgeon"}
                  </p>
                </div>

                <div className="bg-white/15 backdrop-blur-sm px-5 py-3 rounded-2xl text-center sm:text-right border border-white/20">
                  <p className="text-[0.65rem] uppercase tracking-wider text-white/80">
                    {lang === "bn" ? "সিরিয়াল নম্বর" : "Serial No"}
                  </p>
                  <p className="text-3xl font-mono font-bold text-amber-300">
                    {receipt.serialNo}
                  </p>
                  <p className="text-xs text-white/80 mt-0.5">
                    Date: {receipt.date}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-emerald-900">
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
                      <p className="text-xs text-emerald-700">
                        {lang === "bn"
                          ? "রিসিপ্টের PDF সেভ/প্রিন্ট করুন এবং চেম্বারে আসার সময় সাথে রাখুন।"
                          : "Save/print this serial PDF and bring it when visiting the chamber."}
                      </p>
                    </div>
                  </div>
                  {receipt.type === "project" &&
                    receipt.paymentMethod === "bkash" && (
                      <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase shrink-0">
                        PAID ৳2,000
                      </span>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-line py-5">
                  {receiptItems.map((item) => (
                    <div key={item.no} className="flex items-start gap-2.5">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-royal/10 text-royal font-mono text-xs font-bold shrink-0 mt-0.5">
                        {item.no}
                      </span>
                      <div>
                        <span className="text-xs text-muted block">
                          {item.label}
                        </span>
                        <span
                          className={
                            item.bold
                              ? "font-bold text-ink text-base"
                              : "font-semibold text-ink"
                          }
                        >
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-line space-y-2.5 text-sm">
                  {receipt.type === "general" ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted">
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
                      <p className="text-xs text-muted pt-1">
                        *{" "}
                        {lang === "bn"
                          ? "নোট: সাধারণ চেম্বার সিরিয়ালের জন্য কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই। ভিজিট ফি সরাসরি চেম্বারে পরিশোধ করবেন।"
                          : "Note: No advance payment is required for a general chamber appointment. Consultation fee is payable directly at the chamber."}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted">
                          {lang === "bn"
                            ? "পেমেন্ট মাধ্যম:"
                            : "Payment Method:"}
                        </span>
                        <span className="font-bold text-ink">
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
                            <span className="text-muted">
                              {lang === "bn"
                                ? "বিকাশ Transaction ID (TrxID):"
                                : "bKash Transaction ID (TrxID):"}
                            </span>
                            <span className="font-mono font-bold text-pink-700">
                              {receipt.trxId}
                            </span>
                          </div>
                          <div className="flex justify-between text-base pt-2 border-t border-line">
                            <span className="font-bold text-ink">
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

                      <p className="text-xs text-muted pt-2">
                        *{" "}
                        {lang === "bn"
                          ? "নোট: পরিশোধিত ২,০০০ টাকা অগ্রিম ফি মূল ডেলিভারি খরচ থেকে কর্তনযোগ্য। অবশিষ্ট টাকা চেম্বারে/হাসপাতালে পরিশোধ করতে হবে।"
                          : "Note: The 2,000 BDT fixed advance payment is deductible from the total delivery cost. Remaining balance is payable at the chamber/hospital."}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-muted">
                  <div>
                    <p className="font-semibold text-ink">
                      {lang === "bn"
                        ? "যোগাযোগ ও সিরিয়াল:"
                        : "Chamber Contact:"}
                    </p>
                    <p>01926-576245 · 01601874467</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <div className="w-36 border-b border-dashed border-ink/40 mb-1 mx-auto sm:ml-auto" />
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
            <div className="flex justify-center mb-8">
              <div className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-line shadow-inner">
                <button
                  type="button"
                  onClick={() => setActiveTab("general")}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    activeTab === "general"
                      ? "bg-white text-royal shadow-md"
                      : "text-muted hover:text-ink"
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
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    activeTab === "project"
                      ? "bg-royal text-white shadow-md"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <HeartHandshake className="h-4 w-4" />
                  {lang === "bn"
                    ? "নরমাল ডেলিভারি প্রজেক্ট"
                    : "Normal Delivery Project"}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-[28px] border border-royal/15 shadow-xl overflow-hidden">
              <div
                className={`p-6 sm:p-8 text-center relative overflow-hidden transition-colors ${
                  activeTab === "project"
                    ? "bg-royal text-white"
                    : "bg-gradient-to-r from-royal to-ink text-white"
                }`}
              >
                <span className="inline-block bg-white/20 text-white text-[0.7rem] font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                  {activeTab === "project"
                    ? lang === "bn"
                      ? "স্পেশাল প্রজেক্ট কার্ড"
                      : "Special Project Card"
                    : lang === "bn"
                    ? "ডাক্তার সিরিয়াল ফর্ম (অ্যাডভান্স ছাড়াই)"
                    : "Doctor Appointment Form (No Advance)"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold">
                  {activeTab === "project"
                    ? "Normal Delivery Project"
                    : lang === "bn"
                    ? "রোগী দেখার চেম্বার সিরিয়াল"
                    : "Chamber Consultation Booking"}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {lang === "bn"
                    ? "বিশেষজ্ঞ গাইনোকোলজিস্ট — ডাঃ নূর জাহান (মুক্তি)"
                    : "Specialist Gynecologist — Dr. Nurjahan (Mukti)"}
                </p>
                <p className="text-xs font-mono text-amber-200 mt-2">
                  {lang === "bn"
                    ? `পরবর্তী সিরিয়াল নম্বর: ${nextSerialNo}`
                    : `Next Serial No: ${nextSerialNo}`}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-xs font-semibold uppercase text-ink/70">
                      {lang === "bn" ? "1. রোগীর নাম *" : "1. Patient Name *"}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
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
                        className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-ink/70">
                      {lang === "bn" ? "2. বয়স *" : "2. Age *"}
                    </label>
                    <input
                      type="text"
                      name="age"
                      required
                      placeholder={lang === "bn" ? "যেমন: ২৫" : "e.g., 25"}
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                    />
                  </div>
                </div>

                {activeTab === "project" && (
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-ink/70">
                      {lang === "bn"
                        ? "3. স্বামী / অভিভাবকের নাম *"
                        : "3. Husband / Guardian Name *"}
                    </label>
                    <div className="relative">
                      <HeartHandshake className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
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
                        className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-ink/70">
                      {activeTab === "project"
                        ? lang === "bn"
                          ? "4. মোবাইল নম্বর (WhatsApp) *"
                          : "4. Mobile Number (WhatsApp) *"
                        : lang === "bn"
                        ? "3. মোবাইল নম্বর (WhatsApp) *"
                        : "3. Mobile Number (WhatsApp) *"}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="tel"
                        name="mobile"
                        required
                        placeholder="01601874467"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-ink/70">
                      {activeTab === "project"
                        ? lang === "bn"
                          ? "5. ঠিকানা *"
                          : "5. Address *"
                        : lang === "bn"
                        ? "4. ঠিকানা *"
                        : "4. Address *"}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                      <input
                        type="text"
                        name="address"
                        required={activeTab === "project"}
                        placeholder={
                          lang === "bn" ? "বর্তমান ঠিকানা" : "Current address"
                        }
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                      />
                    </div>
                  </div>
                </div>

                {activeTab === "general" ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase text-ink/70">
                          {lang === "bn"
                            ? "5. চেম্বার নির্বাচন করুন *"
                            : "5. Select Chamber *"}
                        </label>
                        <select
                          name="chamber"
                          value={formData.chamber}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal bg-white"
                        >
                          <option value="ইবনে সিনা হাসপাতাল (দড়াটানা)">
                            ইবনে সিনা হাসপাতাল (দড়াটানা, যশোর)
                          </option>
                          <option value="দড়াটানা হাসপাতাল এন্ড ডায়াগনস্টিক">
                            দড়াটানা হাসপাতাল এন্ড ডায়াগনস্টিক
                          </option>
                          <option value="অনলাইন ভিডিও কনসালটেশন">
                            অনলাইন ভিডিও কনসালটেশন (Telehealth)
                          </option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold uppercase text-ink/70">
                          {lang === "bn"
                            ? "6. পছন্দের তারিখ *"
                            : "6. Preferred Date *"}
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                          <input
                            type="date"
                            name="preferredDate"
                            required
                            value={formData.preferredDate}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 leading-relaxed">
                      ✅{" "}
                      {lang === "bn"
                        ? "সাধারণ চেম্বার সিরিয়ালের জন্য কোনো অ্যাডভান্স পেমেন্ট লাগবে না। সাবমিট করলে সিরিয়াল নম্বর (১, ২, ৩...) তৈরি হবে, ডাক্তারের WhatsApp-এ তথ্য যাবে এবং PDF রিসিপ্ট ডাউনলোড করতে পারবেন।"
                        : "No advance payment is required for general chamber serials. Submitting generates a serial number (1, 2, 3...), opens Doctor WhatsApp, and lets you download a PDF receipt."}
                    </div>
                  </>
                ) : (
                  <div className="space-y-5 rounded-2xl border border-pink-200 bg-pink-50/40 p-5">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase text-ink/70">
                        {lang === "bn"
                          ? "পেমেন্ট মাধ্যম নির্বাচন করুন (২,০০০ টাকা ফিক্সড অ্যাডভান্স) *"
                          : "Select Payment Method (2,000 BDT Fixed Advance) *"}
                      </label>
                      <div className="relative">
                        <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                        <select
                          name="paymentMethod"
                          value={formData.paymentMethod}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal bg-white"
                        >
                          <option value="bkash">
                            bKash Payment (2,000 BDT Fixed Advance)
                          </option>
                          <option value="cash">
                            Cash at Chamber (2,000 BDT Advance)
                          </option>
                        </select>
                      </div>
                    </div>

                    {formData.paymentMethod === "bkash" && (
                      <div className="space-y-4 rounded-2xl border border-pink-300 bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-[0.7rem] font-bold uppercase tracking-wider text-pink-700">
                              bKash Personal Number
                            </p>
                            <p className="text-lg font-mono font-bold text-ink">
                              {BKASH_NUMBER}{" "}
                              <span className="text-xs font-sans font-normal text-muted">
                                (Send Money / Personal)
                              </span>
                            </p>
                            <p className="text-xs text-muted mt-0.5">
                              Send Money 2,000 BDT to the above number and enter
                              your bKash Transaction ID (TrxID) below.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={handleCopyNumber}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-pink-700 transition"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Number
                              </>
                            )}
                          </button>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold uppercase text-ink/70">
                            bKash TrxID *
                          </label>
                          <div className="relative">
                            <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                            <input
                              type="text"
                              name="trxId"
                              required={formData.paymentMethod === "bkash"}
                              placeholder="যেমন: 9J74H2K9L1"
                              value={formData.trxId}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-line rounded-xl text-sm uppercase focus:outline-none focus:border-royal"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-ink/70">
                    {lang === "bn"
                      ? "সমস্যা / নোট (ঐচ্ছিক)"
                      : "Health Concern / Note (Optional)"}
                  </label>
                  <textarea
                    name="problem"
                    rows={3}
                    placeholder={
                      lang === "bn"
                        ? "সংক্ষেপে সমস্যা বা বিশেষ কোনো তথ্য থাকলে লিখুন..."
                        : "Briefly describe your concern or notes..."
                    }
                    value={formData.problem}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-line rounded-xl text-sm focus:outline-none focus:border-royal"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full py-3.5 text-sm font-semibold shadow-lg disabled:opacity-60"
                >
                  {loading
                    ? lang === "bn"
                      ? "সিরিয়াল তৈরি হচ্ছে..."
                      : "Generating Serial..."
                    : lang === "bn"
                    ? `সিরিয়াল বুক করুন (#${nextSerialNo})`
                    : `Confirm Serial (#${nextSerialNo})`}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
