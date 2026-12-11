const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  receiptNo: { type: String, default: '' },
  date: { type: String, required: true },
  type: { type: String, default: 'general' },
  patientName: { type: String, required: true },
  age: { type: String, default: '' },
  guardianName: { type: String, default: '' },
  address: { type: String, default: '' },
  phone: { type: String, required: true },
  mobile: { type: String, default: '' },
  chamber: { type: String, required: true },
  preferredDate: { type: String, default: '' },
  paymentMethod: { type: String, default: 'none' },
  trxId: { type: String, default: '' },
  advancePaid: { type: Number, default: 0 },
  serialNumber: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', appointmentSchema);