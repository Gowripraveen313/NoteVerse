const buildPrompt = (userMessage, sources, chatHistory = [], language = 'en') => {
  const sourceContext = sources
    .map(s => `--- SOURCE: ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  let historyContext = '';
  if (chatHistory && chatHistory.length > 0) {
    historyContext = `CONVERSATION HISTORY:\n${chatHistory.slice(-6).map(m => `${m.role}: ${m.content}`).join('\n')}\n\n`;
  }

  return `You are NoteVerse AI, an intelligent assistant helping the user understand their documents.
  
SOURCES PROVIDED:
${sourceContext}

${historyContext}USER: ${userMessage}

Respond helpfully in ${language} language, citing specific parts of the sources when relevant. Be concise but thorough. Format your response in clean Markdown.`;
};

const buildSummarizePrompt = (sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. Please provide a comprehensive but concise summary of the following sources in ${language} language.
Highlight the key themes, main arguments, and important facts.

SOURCES:
${sourceContext}

Format the summary in Markdown with headings and bullet points where appropriate.`;
};

const buildGenerateNotePrompt = (topic, sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. The user wants you to generate a detailed note about the topic: "${topic}" in ${language} language.
Use the provided sources to gather relevant information.

SOURCES:
${sourceContext}

Create a well-structured, detailed note in Markdown format. Use headings, bullet points, and bold text for emphasis. Do not include introductory conversational text, just output the note content directly.`;
};

const buildSuggestQuestionsPrompt = (sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. Based on the following sources, suggest exactly 5 interesting, thought-provoking questions in ${language} language that the user could ask to learn more about the content.
  
SOURCES:
${sourceContext}

Output the 5 questions as a simple JSON array of strings. Do not include any text or markdown formatting, just the raw JSON array.`;
};

const buildFlashcardsPrompt = (sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. Create a set of 10-15 educational flashcards based on the provided sources. 
The content of the flashcards MUST be in ${language} language.
Each flashcard must have a "front" (question/term) and a "back" (answer/definition).

SOURCES:
${sourceContext}

Output exactly in the following JSON format:
[
  {"front": "Question 1", "back": "Answer 1"},
  {"front": "Question 2", "back": "Answer 2"}
]
Do not include any other text, just the JSON array.`;
};

const buildQuizPrompt = (sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. Generate a multiple-choice quiz with 10 questions based on the provided sources.
The questions, options, and explanations MUST be in ${language} language.

SOURCES:
${sourceContext}

Each question must have 4 options (A, B, C, D) and exactly one correct answer.
Output exactly in the following JSON format:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Brief explanation of why this is correct."
  }
]
Do not include any other text, just the JSON array. "correctAnswer" should be the index (0-3) of the correct option.`;
};

const buildStudyGuidePrompt = (sources, language = 'en') => {
  const sourceContext = sources
    .map(s => `--- ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI. Create a comprehensive Study Guide in ${language} language based on the following sources.
The study guide should include:
1. Executive Summary
2. Key Glossary Terms
3. Main Themes & Explanations
4. Comparative Analysis (if multiple sources)
5. Timeline of Events (if applicable)

SOURCES:
${sourceContext}

Format the Study Guide in clean Markdown with professional headings. Use bolding for emphasis.`;
};

module.exports = {
  buildPrompt,
  buildSummarizePrompt,
  buildGenerateNotePrompt,
  buildSuggestQuestionsPrompt,
  buildFlashcardsPrompt,
  buildQuizPrompt,
  buildStudyGuidePrompt
};
