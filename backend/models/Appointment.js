const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    serialNo: { type: Number },
    serialNumber: { type: Number },
    receiptNo: { type: String, default: '' },
    date: { type: String, required: true },
    type: { type: String, enum: ['general', 'project'], default: 'general' },
    patientName: { type: String, required: true, trim: true },
    age: { type: String, default: '', trim: true },
    guardianName: { type: String, default: '', trim: true },
    address: { type: String, default: '', trim: true },
    phone: { type: String, required: true, trim: true },
    mobile: { type: String, default: '', trim: true },
    chamber: { type: String, required: true, trim: true },
    preferredDate: { type: String, default: '', trim: true },
    problem: { type: String, default: '', trim: true },
    paymentMethod: { type: String, default: 'none', trim: true },
    trxId: { type: String, default: '', trim: true, uppercase: true },
    advancePaid: { type: Number, default: 0 },
  },
  { timestamps: true }
);

appointmentSchema.pre('save', function (next) {
  if (this.serialNo != null && this.serialNumber == null) {
    this.serialNumber = this.serialNo;
  } else if (this.serialNumber != null && this.serialNo == null) {
    this.serialNo = this.serialNumber;
  }

  if (this.phone && !this.mobile) {
    this.mobile = this.phone;
  } else if (this.mobile && !this.phone) {
    this.phone = this.mobile;
  }

  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
