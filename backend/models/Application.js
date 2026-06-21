const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  company: {
    type: String,
    required: [true, 'Please add a company name'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Please add a job role/title'],
    trim: true
  },
  location: {
    type: String,
    default: 'Remote'
  },
  jobLink: {
    type: String,
    default: ''
  },
  salary: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: [
      'Wishlist',
      'Applied',
      'OA Scheduled',
      'OA Cleared',
      'Interview',
      'Selected',
      'Rejected'
    ],
    default: 'Wishlist'
  },
  deadline: {
    type: Date
  },
  notes: {
    type: String,
    default: ''
  },
  appliedDate: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Application', ApplicationSchema);
