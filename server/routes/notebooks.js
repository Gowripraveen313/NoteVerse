const express = require('express');
const router = express.Router();
const {
  getNotebooks,
  getNotebook,
  createNotebook,
  updateNotebook,
  deleteNotebook
} = require('../controllers/notebookController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getNotebooks)
  .post(protect, createNotebook);

router.route('/:id')
  .get(protect, getNotebook)
  .put(protect, updateNotebook)
  .delete(protect, deleteNotebook);

module.exports = router;
