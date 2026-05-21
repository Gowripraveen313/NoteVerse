const fs = require('fs').promises;
const Source = require('../models/Source');
const Notebook = require('../models/Notebook');
const { parseFile, getWordCount } = require('../services/fileParser');

// @desc    Upload file and extract text
// @route   POST /api/sources/upload
// @access  Private
const uploadSourceFile = async (req, res) => {
  if (!req.file || !req.body.notebookId) {
    if (req.file) await fs.unlink(req.file.path).catch(console.error);
    res.status(400);
    throw new Error('Please upload a file and provide notebookId');
  }

  const { notebookId } = req.body;
  const notebook = await Notebook.findById(notebookId);

  if (!notebook || notebook.userId.toString() !== req.user.id) {
    if (req.file) await fs.unlink(req.file.path).catch(console.error);
    res.status(404);
    throw new Error('Notebook not found or not authorized');
  }

  try {
    console.log(`Parsing file: ${req.file.path}, mimetype: ${req.file.mimetype}`);
    const rawText = await parseFile(req.file.path, req.file.mimetype);
    console.log(`Parsing successful, word count: ${getWordCount(rawText)}`);
    
    let type = 'txt';
    if (req.file.mimetype === 'application/pdf') type = 'pdf';
    else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') type = 'docx';

    const source = await Source.create({
      notebookId,
      userId: req.user.id,
      type,
      name: req.file.originalname,
      rawText,
      fileSize: req.file.size,
      wordCount: getWordCount(rawText)
    });

    notebook.sources.push(source._id);
    await notebook.save();

    // Clean up temp file
    await fs.unlink(req.file.path);

    res.status(201).json(source);
  } catch (error) {
    console.error("Upload error details:", error);
    if (req.file) await fs.unlink(req.file.path).catch(console.error);
    res.status(500);
    throw new Error(`Upload failed: ${error.message}`);
  }
};

// @desc    Add text source directly
// @route   POST /api/sources/text
// @access  Private
const addTextSource = async (req, res) => {
  const { notebookId, name, text } = req.body;

  if (!notebookId || !name || !text) {
    res.status(400);
    throw new Error('Please provide notebookId, name, and text');
  }

  const notebook = await Notebook.findById(notebookId);
  if (!notebook || notebook.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Notebook not found or not authorized');
  }

  const source = await Source.create({
    notebookId,
    userId: req.user.id,
    type: 'text',
    name,
    rawText: text,
    fileSize: Buffer.byteLength(text, 'utf8'),
    wordCount: getWordCount(text)
  });

  notebook.sources.push(source._id);
  await notebook.save();

  res.status(201).json(source);
};

// @desc    Get all sources for a notebook
// @route   GET /api/sources/:notebookId
// @access  Private
const getSources = async (req, res) => {
  const notebook = await Notebook.findById(req.params.notebookId);
  
  if (!notebook || notebook.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Notebook not found or not authorized');
  }

  const sources = await Source.find({ notebookId: req.params.notebookId }).sort('-uploadedAt');
  res.status(200).json(sources);
};

// @desc    Delete a source
// @route   DELETE /api/sources/:id
// @access  Private
const deleteSource = async (req, res) => {
  const source = await Source.findById(req.params.id);

  if (!source) {
    res.status(404);
    throw new Error('Source not found');
  }

  if (source.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  const notebook = await Notebook.findById(source.notebookId);
  if (notebook) {
    notebook.sources = notebook.sources.filter(s => s.toString() !== source._id.toString());
    await notebook.save();
  }

  await source.deleteOne();
  res.status(200).json({ id: req.params.id });
};

module.exports = {
  uploadSourceFile,
  addTextSource,
  getSources,
  deleteSource
};
