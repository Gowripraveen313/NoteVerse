const Notebook = require('../models/Notebook');
const Source = require('../models/Source');
const { generateContent, generateContentStream } = require('../services/aiService');
const { 
  buildPrompt, 
  buildSummarizePrompt, 
  buildGenerateNotePrompt, 
  buildSuggestQuestionsPrompt 
} = require('../services/contextBuilder');

// Helper to get sources for a notebook
const getNotebookSources = async (notebookId, userId) => {
  const notebook = await Notebook.findById(notebookId);
  if (!notebook || notebook.userId.toString() !== userId) {
    throw new Error('Notebook not found or not authorized');
  }
  return await Source.find({ notebookId });
};

// @desc    Send message, get AI response
// @route   POST /api/ai/chat
// @access  Private
const chat = async (req, res) => {
  const { notebookId, message, history, language = 'en' } = req.body;

  if (!notebookId || !message) {
    res.status(400);
    throw new Error('Please provide notebookId and message');
  }

  try {
    const sources = await getNotebookSources(notebookId, req.user.id);
    const prompt = buildPrompt(message, sources, history, language);
    
    // For streaming response
    if (req.query.stream === 'true') {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const stream = await generateContentStream(prompt);
      
      for await (const chunk of stream) {
        const chunkText = chunk.text();
        res.write(`data: ${JSON.stringify({ text: chunkText })}\n\n`);
      }
      res.write('data: {"done": true}\n\n');
      return res.end();
    } else {
      // Normal response
      const responseText = await generateContent(prompt);
      res.status(200).json({ reply: responseText });
    }
  } catch (error) {
    if (error.message.includes('Notebook not found')) {
      res.status(404);
      throw error;
    }
    console.error('AI Chat Error:', error);
    res.status(500);
    throw new Error(error.message || 'Failed to generate AI response');
  }
};

// @desc    Summarize all sources in notebook
// @route   POST /api/ai/summarize
// @access  Private
const summarize = async (req, res) => {
  const { notebookId, language = 'en' } = req.body;

  if (!notebookId) {
    res.status(400);
    throw new Error('Please provide notebookId');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  if (sources.length === 0) {
    res.status(400);
    throw new Error('No sources found in this notebook to summarize');
  }

  const prompt = buildSummarizePrompt(sources, language);
  const responseText = await generateContent(prompt);

  res.status(200).json({ summary: responseText });
};

// @desc    Generate a note from sources on a topic
// @route   POST /api/ai/generate-note
// @access  Private
const generateNote = async (req, res) => {
  const { notebookId, topic, language = 'en' } = req.body;

  if (!notebookId || !topic) {
    res.status(400);
    throw new Error('Please provide notebookId and topic');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  const prompt = buildGenerateNotePrompt(topic, sources, language);
  const responseText = await generateContent(prompt);

  res.status(200).json({ noteContent: responseText });
};

// @desc    Return 5 starter questions about the notebook content
// @route   POST /api/ai/suggest-questions
// @access  Private
const suggestQuestions = async (req, res) => {
  const { notebookId, language = 'en' } = req.body;

  if (!notebookId) {
    res.status(400);
    throw new Error('Please provide notebookId');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  if (sources.length === 0) {
    return res.status(200).json({ questions: [] });
  }

  const prompt = buildSuggestQuestionsPrompt(sources, language);
  try {
    const responseText = await generateContent(prompt);
    // Attempt to parse JSON
    let questions = [];
    try {
      // Clean up markdown in case the AI included it despite instructions
      const cleanText = responseText.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
      questions = JSON.parse(cleanText);
    } catch (e) {
      // Fallback if AI didn't return valid JSON array
      questions = responseText.split('\n')
        .map(q => q.replace(/^\d+\.\s*/, '').replace(/^- /,'').trim())
        .filter(q => q.length > 0)
        .slice(0, 5);
    }
    
    res.status(200).json({ questions });
  } catch (error) {
    res.status(500);
    throw new Error('Failed to suggest questions');
  }
};

// @desc    Generate flashcards from sources
// @route   POST /api/ai/flashcards
// @access  Private
const generateFlashcards = async (req, res) => {
  const { notebookId, language = 'en' } = req.body;
  if (!notebookId) {
    res.status(400);
    throw new Error('Please provide notebookId');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  if (sources.length === 0) {
    return res.status(200).json({ flashcards: [] });
  }

  const { buildFlashcardsPrompt } = require('../services/contextBuilder');
  const prompt = buildFlashcardsPrompt(sources, language);

  try {
    const responseText = await generateContent(prompt);
    const cleanText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const flashcards = JSON.parse(cleanText);
    res.status(200).json({ flashcards });
  } catch (error) {
    console.error('Flashcards Generation Error:', error);
    res.status(500);
    throw new Error('Failed to generate flashcards');
  }
};

// @desc    Generate quiz from sources
// @route   POST /api/ai/quiz
// @access  Private
const generateQuiz = async (req, res) => {
  const { notebookId, language = 'en' } = req.body;
  if (!notebookId) {
    res.status(400);
    throw new Error('Please provide notebookId');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  if (sources.length === 0) {
    return res.status(200).json({ quiz: [] });
  }

  const { buildQuizPrompt } = require('../services/contextBuilder');
  const prompt = buildQuizPrompt(sources, language);

  try {
    const responseText = await generateContent(prompt);
    const cleanText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const quiz = JSON.parse(cleanText);
    res.status(200).json({ quiz });
  } catch (error) {
    console.error('Quiz Generation Error:', error);
    res.status(500);
    throw new Error('Failed to generate quiz');
  }
};

// @desc    Generate study guide from sources
// @route   POST /api/ai/study-guide
// @access  Private
const generateStudyGuide = async (req, res) => {
  const { notebookId, language = 'en' } = req.body;
  if (!notebookId) {
    res.status(400);
    throw new Error('Please provide notebookId');
  }

  const sources = await getNotebookSources(notebookId, req.user.id);
  if (sources.length === 0) {
    return res.status(200).json({ studyGuide: '' });
  }

  const { buildStudyGuidePrompt } = require('../services/contextBuilder');
  const prompt = buildStudyGuidePrompt(sources, language);

  try {
    const responseText = await generateContent(prompt);
    res.status(200).json({ studyGuide: responseText });
  } catch (error) {
    console.error('Study Guide Error:', error);
    res.status(500);
    throw new Error('Failed to generate study guide');
  }
};

module.exports = {
  chat,
  summarize,
  generateNote,
  suggestQuestions,
  generateFlashcards,
  generateQuiz,
  generateStudyGuide
};
