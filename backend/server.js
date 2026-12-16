const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Appointment = require('./models/Appointment');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://dr-nurjahan-portfolio.vercel.app',
  'https://www.drnurjahanmukti.com',
  'https://drnurjahanmukti.com',
  'http://localhost:5173',
  'http://localhost:3000',
];

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

app.use(cors(corsOptions));
app.options('{*splat}', cors(corsOptions));
app.use(express.json({ limit: '1mb' }));

function guardianNameOrDefault(val) {
  return String(val || '').trim();
}

function paymentMethodOrDefault(val) {
  return val ? String(val).trim() : 'none';
}

async function getNextSerialNumber(chamber, preferredDate) {
  const query = {};
  if (chamber) query.chamber = chamber;
  if (preferredDate) query.preferredDate = preferredDate;

  const existing = await Appointment.find(query)
    .select('serialNo serialNumber receiptNo')
    .lean();

  let maxSerial = 0;
  for (const item of existing) {
    const numField = Number(item.serialNo ?? item.serialNumber ?? 0);
    const numReceipt = Number(String(item.receiptNo || '').replace(/\D/g, ''));
    const current = Math.max(
      Number.isFinite(numField) ? numField : 0,
      Number.isFinite(numReceipt) ? numReceipt : 0
    );
    if (current > maxSerial) {
      maxSerial = current;
    }
  }
  return maxSerial + 1;
}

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
  console.error('Database Connection Error:', err.message);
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
    const cleanChamber = body.chamber ? String(body.chamber).trim() : '';
    const cleanPreferredDate = body.preferredDate ? String(body.preferredDate).trim() : '';

    const hasExplicitSerial =
      body.serialNo != null && body.serialNo !== '' && Number(body.serialNo) > 0
        ? true
        : body.serialNumber != null && body.serialNumber !== '' && Number(body.serialNumber) > 0
        ? true
        : false;

    const providedSerial =
      body.serialNo != null && body.serialNo !== '' && Number(body.serialNo) > 0
        ? Number(body.serialNo)
        : body.serialNumber != null && body.serialNumber !== '' && Number(body.serialNumber) > 0
        ? Number(body.serialNumber)
        : null;

    let savedAppointment = null;
    const maxAttempts = hasExplicitSerial ? 1 : 3;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const nextSerial =
        providedSerial || (await getNextSerialNumber(cleanChamber, cleanPreferredDate)) + attempt;
      const resolvedReceiptNo = body.receiptNo ? String(body.receiptNo).trim() : String(nextSerial);

      const newAppointment = new Appointment({
        serialNo: nextSerial,
        serialNumber: nextSerial,
        receiptNo: resolvedReceiptNo,
        date: body.date ? String(body.date).trim() : new Date().toLocaleDateString('en-GB'),
        type: body.type === 'project' ? 'project' : 'general',
        patientName: body.patientName ? String(body.patientName).trim() : '',
        age: body.age ? String(body.age).trim() : '',
        guardianName: body.guardianName ? guardianNameOrDefault(body.guardianName) : '',
        address: body.address ? String(body.address).trim() : '',
        phone: resolvedPhone,
        mobile: resolvedMobile,
        chamber: cleanChamber,
        preferredDate: cleanPreferredDate,
        problem: body.problem ? String(body.problem).trim() : '',
        paymentMethod: paymentMethodOrDefault(body.paymentMethod),
        trxId: body.trxId ? String(body.trxId).trim().toUpperCase() : '',
        advancePaid: Number(body.advancePaid) || 0,
      });

      try {
        savedAppointment = await newAppointment.save();
        break;
      } catch (saveErr) {
        if (saveErr.code === 11000 && attempt < maxAttempts - 1) {
          continue;
        }
        throw saveErr;
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      serialNo: savedAppointment.serialNo ?? savedAppointment.serialNumber,
      receiptNo: savedAppointment.receiptNo,
      whatsappSent: false,
      data: savedAppointment,
    });
  } catch (error) {
    console.error('POST /api/appointments error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ success: false, error: error.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: 'Duplicate record or serial number conflict',
        details: error.keyValue,
      });
    }
    return res.status(500).json({ success: false, error: error.message });
  }
});

app.get(['/api/appointments', '/appointments'], async (req, res) => {
  try {
    await connectDB();
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    console.error('GET /api/appointments error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

app.use((err, req, res, next) => {
  console.error('Unhandled Express Error:', err);
  const statusCode = err.message && err.message.startsWith('Not allowed by CORS') ? 403 : 500;
  return res.status(statusCode).json({ success: false, error: err.message || 'Internal Server Error' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
