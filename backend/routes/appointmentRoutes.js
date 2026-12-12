const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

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
    } = req.body;

    const resolvedPhone = (phone || mobile || '').toString().trim();
    const resolvedMobile = (mobile || phone || '').toString().trim();
    const resolvedSerial =
      serialNo != null && serialNo !== ''
        ? Number(serialNo)
        : serialNumber != null && serialNumber !== ''
        ? Number(serialNumber)
        : undefined;

    const newAppointment = new Appointment({
      serialNo: resolvedSerial,
      serialNumber: resolvedSerial,
      receiptNo: receiptNo ? String(receiptNo).trim() : '',
      date: date ? String(date).trim() : new Date().toLocaleDateString('en-GB'),
      type: type === 'project' ? 'project' : 'general',
      patientName: patientName ? String(patientName).trim() : '',
      age: age ? String(age).trim() : '',
      guardianName: guardianName ? String(guardianName).trim() : '',
      address: address ? String(address).trim() : '',
      phone: resolvedPhone,
      mobile: resolvedMobile,
      chamber: chamber ? String(chamber).trim() : '',
      preferredDate: preferredDate ? String(preferredDate).trim() : '',
      problem: problem ? String(problem).trim() : '',
      paymentMethod: paymentMethod ? String(paymentMethod).trim() : 'none',
      trxId: trxId ? String(trxId).trim().toUpperCase() : '',
      advancePaid: Number(advancePaid) || 0,
    });

    const savedAppointment = await newAppointment.save();

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      serialNo: savedAppointment.serialNo ?? savedAppointment.serialNumber,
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
