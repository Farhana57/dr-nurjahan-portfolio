const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

const DEFAULT_DOCTOR_WHATSAPP = '01601874467';

function normalizeBdPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('0')) return `88${digits}`;
  return `880${digits}`;
}

function resolveWhatsappApiUrl() {
  if (process.env.WHATSAPP_API_URL && process.env.WHATSAPP_API_URL.trim()) {
    return process.env.WHATSAPP_API_URL.trim();
  }
  if (process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_PHONE_NUMBER_ID.trim()) {
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID.trim();
    return `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;
  }
  return '';
}

async function sendWhatsappMessage(toPhone, messageText) {
  const formattedNumber = normalizeBdPhone(toPhone);
  const apiUrl = resolveWhatsappApiUrl();
  const apiToken = (process.env.WHATSAPP_API_TOKEN || '').trim();

  if (!formattedNumber || !apiUrl || !apiToken) {
    console.warn('WhatsApp skipped: missing phone, WHATSAPP_PHONE_NUMBER_ID/WHATSAPP_API_URL, or WHATSAPP_API_TOKEN');
    return false;
  }

  const isMetaCloudApi = apiUrl.includes('graph.facebook.com');
  const payload = isMetaCloudApi
    ? {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: formattedNumber,
        type: 'text',
        text: {
          preview_url: false,
          body: messageText,
        },
      }
    : {
        to: formattedNumber,
        phone: formattedNumber,
        message: messageText,
      };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`WhatsApp API error (${response.status}): ${responseText}`);
  }

  console.log('WhatsApp sent to:', formattedNumber, responseText);
  return true;
}

async function getNextSerialNumber(chamber, preferredDate) {
  const query = {};
  if (chamber) query.chamber = chamber;
  if (preferredDate) query.preferredDate = preferredDate;

  const existing = await Appointment.find(query).select('serialNo serialNumber receiptNo').lean();
  let maxSerial = 0;

  for (const item of existing) {
    const numFromField = Number(item.serialNo ?? item.serialNumber ?? 0);
    const numFromReceipt = Number(String(item.receiptNo || '').replace(/\D/g, ''));
    const currentMax = Math.max(
      Number.isFinite(numFromField) ? numFromField : 0,
      Number.isFinite(numFromReceipt) ? numFromReceipt : 0
    );
    if (currentMax > maxSerial) {
      maxSerial = currentMax;
    }
  }

  return maxSerial + 1;
}

// GET: সব অ্যাপয়েন্টমেন্ট তালিকা দেখার জন্য
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST: নতুন অ্যাপয়েন্টমেন্ট সেভ করার জন্য
router.post('/', async (req, res) => {
  try {
    const {
      serialNo,
      serialNumber,
      receiptNo,
      date,
      type,
      patientName,
      age,
      guardianName,
      address,
      phone,
      mobile,
      chamber,
      preferredDate,
      problem,
      paymentMethod,
      trxId,
      advancePaid,
      doctorPhone,
      doctorWhatsapp,
      whatsappMessage,
    } = req.body;

    const resolvedPhone = (phone || mobile || '').toString().trim();
    const resolvedMobile = (mobile || phone || '').toString().trim();
    const cleanChamber = chamber ? String(chamber).trim() : '';
    const cleanPreferredDate = preferredDate ? String(preferredDate).trim() : '';

    const providedSerial =
      serialNo != null && serialNo !== '' && Number(serialNo) > 0
        ? Number(serialNo)
        : serialNumber != null && serialNumber !== '' && Number(serialNumber) > 0
        ? Number(serialNumber)
        : null;

    const nextSerial = providedSerial || (await getNextSerialNumber(cleanChamber, cleanPreferredDate));
    const resolvedReceiptNo = receiptNo ? String(receiptNo).trim() : String(nextSerial);

    const newAppointment = new Appointment({
      serialNo: nextSerial,
      serialNumber: nextSerial,
      receiptNo: resolvedReceiptNo,
      date: date ? String(date).trim() : new Date().toLocaleDateString('en-GB'),
      type: type === 'project' ? 'project' : 'general',
      patientName: patientName ? String(patientName).trim() : '',
      age: age ? String(age).trim() : '',
      guardianName: guardianName ? String(guardianName).trim() : '',
      address: address ? String(address).trim() : '',
      phone: resolvedPhone,
      mobile: resolvedMobile,
      chamber: cleanChamber,
      preferredDate: cleanPreferredDate,
      problem: problem ? String(problem).trim() : '',
      paymentMethod: paymentMethod ? String(paymentMethod).trim() : 'none',
      trxId: trxId ? String(trxId).trim().toUpperCase() : '',
      advancePaid: Number(advancePaid) || 0,
    });

    const savedAppointment = await newAppointment.save();

    const finalSerial =
      savedAppointment.receiptNo ||
      savedAppointment.serialNo ||
      savedAppointment.serialNumber ||
      nextSerial;
    const finalDate = savedAppointment.date || newAppointment.date;
    const finalName = savedAppointment.patientName || 'Patient';
    const finalAge = savedAppointment.age || 'N/A';
    const finalAddress = savedAppointment.address || 'N/A';
    const finalChamber = savedAppointment.chamber || 'Chamber';
    const finalPreferredDate = savedAppointment.preferredDate || finalDate;
    const finalTrxId = savedAppointment.trxId || '';
    const targetDoctorWhatsapp =
      process.env.DOCTOR_WHATSAPP_NUMBER ||
      process.env.DOCTOR_SMS_NUMBER ||
      doctorWhatsapp ||
      doctorPhone ||
      DEFAULT_DOCTOR_WHATSAPP;

    const customMsg = whatsappMessage ? String(whatsappMessage).trim() : '';

    const patientWhatsappMsg =
      customMsg ||
      `সিরিয়াল কনফার্মেশন — ডাঃ নূর জাহান (মুক্তি)\n` +
        `সিরিয়াল নম্বর: #${finalSerial}\n` +
        `তারিখ: ${finalDate}\n` +
        `রোগীর নাম: ${finalName} (বয়স: ${finalAge})\n` +
        `চেম্বার: ${finalChamber} | পছন্দের তারিখ: ${finalPreferredDate}\n` +
        `ঠিকানা: ${finalAddress}` +
        (finalTrxId ? `\nTrxID: ${finalTrxId}` : '');

    const doctorWhatsappMsg =
      `নতুন সিরিয়াল বুকিং — ডাঃ নূর জাহান (মুক্তি)\n` +
      `সিরিয়াল নম্বর: #${finalSerial} (${finalDate})\n` +
      `রোগীর নাম: ${finalName} (বয়স: ${finalAge})\n` +
      `রোগীর WhatsApp/ফোন: ${resolvedPhone || 'N/A'}\n` +
      `চেম্বার: ${finalChamber} | তারিখ: ${finalPreferredDate}\n` +
      `ঠিকানা: ${finalAddress}` +
      (finalTrxId ? `\nTrxID: ${finalTrxId}` : '');

    try {
      const results = await Promise.all([
        sendWhatsappMessage(resolvedPhone, patientWhatsappMsg),
        sendWhatsappMessage(targetDoctorWhatsapp, doctorWhatsappMsg),
      ]);
      if (results[0] || results[1]) {
        savedAppointment.whatsappSent = true;
        await savedAppointment.save();
      }
    } catch (waErr) {
      console.error('WhatsApp sending error:', waErr.message || waErr);
    }

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      serialNo: savedAppointment.serialNo ?? savedAppointment.serialNumber,
      receiptNo: savedAppointment.receiptNo,
      data: savedAppointment,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ success: false, error: error.message });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
