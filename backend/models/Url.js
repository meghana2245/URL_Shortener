const mongoose = require('mongoose');

// Counter Schema to track auto-incrementing Base-10 integers safely
const counterSchema = new mongoose.Schema({
  _id: {
    type: String,
    required: true
  },
  seq: {
    type: Number,
    default: 9999
  }
});

const Counter = mongoose.model('Counter', counterSchema);

// Url Schema with URL validation and unique requirements
const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: [true, 'Original URL is required'],
    validate: {
      validator: function(v) {
        try {
          const parsed = new URL(v);
          return parsed.protocol === 'http:' || parsed.protocol === 'https:';
        } catch (e) {
          return false;
        }
      },
      message: props => `${props.value} is not a valid HTTP or HTTPS URL.`
    }
  },
  urlId: {
    type: Number,
    required: true,
    unique: true
  },
  shortCode: {
    type: String,
    required: true,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Url = mongoose.model('Url', urlSchema);

module.exports = {
  Url,
  Counter
};
