const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: String,
  role: {
    type: String,
    enum: ['Admin', 'Engineer'],
    default: 'Engineer',
  },
});


module.exports = mongoose.model('User', userSchema);
