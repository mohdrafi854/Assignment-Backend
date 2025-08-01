const mongoose = require('mongoose');

const engineerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  role: {
    type: String,
    enum: ['Engineer', 'Admin'],
    default: 'Engineer',
  },
  skills: [String],
  capacity: {
    type: Number,
    default: 100,
  },
  currentUtilization: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Engineer', engineerSchema);