const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('express-async-errors');

const { errorHandler } = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.VITE_API_URL ? process.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Routes
app.get('/api', (req, res) => {
  res.status(200).json({ message: 'NoteVerse API is running' });
})
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notebooks', require('./routes/notebooks'));
app.use('/api/notes', require('./routes/notes'));
app.use('/api/sources', require('./routes/sources'));
app.use('/api/ai', require('./routes/ai'));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'NoteVerse API is running',
    aiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Use Error Handler
app.use(errorHandler);

module.exports = app;
