const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const {
  uploadSourceFile,
  addTextSource,
  getSources,
  deleteSource
} = require('../controllers/sourceController');

router.post('/upload', protect, upload.single('file'), uploadSourceFile);
router.post('/text', protect, addTextSource);
router.get('/:notebookId', protect, getSources);
router.delete('/:id', protect, deleteSource);

module.exports = router;
