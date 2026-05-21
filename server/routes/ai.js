const express = require('express');
const router = express.Router();
const {
  chat,
  summarize,
  generateNote,
  suggestQuestions,
  generateFlashcards,
  generateQuiz,
  generateStudyGuide
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/chat', protect, chat);
router.post('/summarize', protect, summarize);
router.post('/generate-note', protect, generateNote);
router.post('/suggest-questions', protect, suggestQuestions);
router.post('/flashcards', protect, generateFlashcards);
router.post('/quiz', protect, generateQuiz);
router.post('/study-guide', protect, generateStudyGuide);

module.exports = router;
