const express = require('express');
const router = express.Router();
const {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  togglePin
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createNote);

router.route('/:id')
  .put(protect, updateNote)
  .delete(protect, deleteNote);

router.route('/:notebookId')
  .get(protect, getNotes);

router.route('/:id/pin')
  .post(protect, togglePin);

module.exports = router;
