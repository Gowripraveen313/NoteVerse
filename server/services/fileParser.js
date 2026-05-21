const fs = require('fs').promises;
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const parseFile = async (filePath, mimetype) => {
  let rawText = '';

  try {
    if (mimetype === 'application/pdf') {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdfParse(dataBuffer);
      rawText = data.text;
    } 
    else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ path: filePath });
      rawText = result.value;
    } 
    else if (mimetype === 'text/plain') {
      rawText = await fs.readFile(filePath, 'utf8');
    }
    
    return rawText;
  } catch (error) {
    console.error(`Error parsing file ${filePath}:`, error);
    throw error; // Throw original error for better debugging
  }
};

const getWordCount = (text) => {
  if (!text) return 0;
  return text.trim().split(/\s+/).length;
};

module.exports = {
  parseFile,
  getWordCount
};
