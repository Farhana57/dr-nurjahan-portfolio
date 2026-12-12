const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Appointment = require('./models/Appointment');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://www.drnurjahanmukti.com',
  'https://drnurjahanmukti.com',
  'http://localhost:5173',
  'http://localhost:3000',
];

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return true;
  return false;
}

const corsOptions = {
  origin: (origin, callback) => {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin) && origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.use(cors(corsOptions));
app.use(express.json());

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is missing');
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB Connected Successfully!');
}

connectDB().catch((err) => {
  console.log('Database Connection Error:', err.message);
});

app.get(['/', '/health'], (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send('<h2>ডাঃ নূরজাহান (মুক্তি) ব্যাকএন্ড সার্ভার সফলভাবে চলছে... 🚀</h2>');
});

app.post(['/api/appointments', '/appointments'], async (req, res) => {
  try {
    await connectDB();

    const body = req.body || {};
    const resolvedPhone = (body.phone || body.mobile || '').toString().trim();
    const resolvedMobile = (body.mobile || body.phone || '').toString().trim();
    const resolvedSerial =
      body.serialNo != null && body.serialNo !== ''
        ? Number(body.serialNo)
        : body.serialNumber != null && body.serialNumber !== ''
        ? Number(body.serialNumber)
        : undefined;

    const newAppointment = new Appointment({
      serialNo: resolvedSerial,
      serialNumber: resolvedSerial,
      receiptNo: body.receiptNo ? String(body.receiptNo).trim() : '',
      date: body.date ? String(body.date).trim() : new Date().toLocaleDateString('en-GB'),
      type: body.type === 'project' ? 'project' : 'general',
      patientName: body.patientName ? String(body.patientName).trim() : '',
      age: body.age ? String(body.age).trim() : '',
      guardianName: body.guardianName ? String(body.guardianName).trim() : '',
      address: body.address ? String(body.address).trim() : '',
      phone: resolvedPhone,
      mobile: resolvedMobile,
      chamber: body.chamber ? String(body.chamber).trim() : '',
      preferredDate: body.preferredDate ? String(body.preferredDate).trim() : '',
      problem: body.problem ? String(body.problem).trim() : '',
      paymentMethod: body.paymentMethod ? String(body.paymentMethod).trim() : 'none',
      trxId: body.trxId ? String(body.trxId).trim().toUpperCase() : '',
      advancePaid: Number(body.advancePaid) || 0,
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

app.get(['/api/appointments', '/appointments'], async (req, res) => {
  try {
    await connectDB();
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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
