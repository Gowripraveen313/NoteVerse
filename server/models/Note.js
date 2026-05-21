const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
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
  title: {
    type: String,
    required: [true, 'Please add a note title']
  },
  content: {
    type: String,
    default: ''
  },
  tags: [String],
  isPinned: {
    type: Boolean,
    default: false
  },
  color: {
    type: String
  },
  aiGenerated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Note', noteSchema);
