const mongoose = require('mongoose');

const sourceSchema = new mongoose.Schema({
  notebookId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Notebook'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  type: {
    type: String,
    enum: ['pdf', 'docx', 'txt', 'url', 'text'],
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a name for the source']
  },
  rawText: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number
  },
  wordCount: {
    type: Number
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Source', sourceSchema);
