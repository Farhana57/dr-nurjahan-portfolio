const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    serialNo: { type: Number },
    serialNumber: { type: Number },
    receiptNo: { type: String, default: '' },
    date: { type: String, default: '' },
    type: { type: String, enum: ['general', 'project'], default: 'general' },
    patientName: { type: String, default: '' },
    age: { type: String, default: '' },
    guardianName: { type: String, default: '' },
    address: { type: String, default: '' },
    phone: { type: String, default: '' },
    mobile: { type: String, default: '' },
    chamber: { type: String, default: '' },
    preferredDate: { type: String, default: '' },
    problem: { type: String, default: '' },
    paymentMethod: { type: String, default: 'none' },
    trxId: { type: String, default: '' },
    advancePaid: { type: Number, default: 0 },
    whatsappSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
