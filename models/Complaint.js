const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const complaintSchema = new mongoose.Schema({
  complainerId: {
    type: String,
    required: true,
    ref: 'User'
  },
  complainerName: {
    type: String,
    required: true
  },
  company: {
    type: String,
    enum: ['airtech', 'chuckmatic'],
    required: true
  },
  machineId: {
    type: String,
    required: true,
    trim: true
  },
  machineName: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'in progress', 'completed'],
    default: 'pending'
  },
  maintainerAssigned: {
    type: Boolean,
    default: false
  },
  maintainerName: {
    type: String,
    default: null
  },
  maintainerId: {
    type: String,
    default: null,
    ref: 'User'
  },
  comments: [commentSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

complaintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);

