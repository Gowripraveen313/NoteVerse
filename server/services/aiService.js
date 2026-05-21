const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI;
let model;

const initAI = () => {
  if (!genAI && process.env.GEMINI_API_KEY) {
    try {
      genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      console.log('AI Service initialized successfully');
    } catch (error) {
      console.error('Failed to initialize AI Service:', error);
    }
  }
};

const generateContent = async (prompt) => {
  initAI();
  if (!model) {
    const errorMsg = 'AI service not initialized. GEMINI_API_KEY is missing from environment. If you just added it to .env, you MUST RESTART the server (Ctrl+C and npm start).';
    console.error(errorMsg);
    throw new Error(errorMsg);
  }
  const result = await model.generateContent(prompt);
  const response = result.response;
  return response.text();
};

const generateContentStream = async (prompt) => {
  initAI();
  if (!model) {
    throw new Error('AI service not initialized. Check GEMINI_API_KEY.');
  }
  const result = await model.generateContentStream(prompt);
  return result.stream;
};

module.exports = {
  generateContent,
  generateContentStream
};
