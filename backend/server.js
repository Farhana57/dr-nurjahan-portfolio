const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Appointment = require('./models/Appointment'); // অ্যাপয়েন্টমেন্ট মডেল

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://www.drnurjahanmukti.com',
  'https://drnurjahanmukti.com',
  'http://localhost:5173',
  'http://localhost:3000'
];

// CORS Configuration
const corsOptions = {
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

// Explicit CORS & Preflight Middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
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

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// MongoDB Database Connection
let isConnected = false;

async function connectDB() {
  if (isConnected || mongoose.connection.readyState === 1) {
    return;
  }
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
  console.log('MongoDB Connected Successfully!');
}

connectDB().catch((err) => {
  console.log('Database Connection Error:', err.message);
});

// Test Route
app.get(['/', '/health'], (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send('<h2>ডাঃ নূরজাহান (মুক্তি) ব্যাকএন্ড সার্ভার সফলভাবে চলছে... 🚀</h2>');
});

// Appointment POST Route - নতুন বুকিং ডাটা সেভ করার জন্য
app.post(['/api/appointments', '/appointments'], async (req, res) => {
  try {
    await connectDB();
    const newAppointment = new Appointment(req.body);
    const savedAppointment = await newAppointment.save();
    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Appointment GET Route - ডাটাবেজের সব বুকিং দেখার জন্য
app.get(['/api/appointments', '/appointments'], async (req, res) => {
  try {
    await connectDB();
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Server Listen
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});