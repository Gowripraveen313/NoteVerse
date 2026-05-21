const Notebook = require('../models/Notebook');
const Note = require('../models/Note');

// @desc    Get all user notebooks
// @route   GET /api/notebooks
// @access  Private
const getNotebooks = async (req, res) => {
  const notebooks = await Notebook.find({ userId: req.user.id }).sort('-createdAt');
  res.status(200).json(notebooks);
};

// @desc    Create a notebook
// @route   POST /api/notebooks
// @access  Private
const createNotebook = async (req, res) => {
  if (!req.body.title) {
    res.status(400);
    throw new Error('Please add a title field');
  }

  const notebook = await Notebook.create({
    userId: req.user.id,
    title: req.body.title,
    description: req.body.description || '',
    emoji: req.body.emoji || '📓',
    color: req.body.color || '#00D4FF'
  });

  res.status(201).json(notebook);
};

// @desc    Get single notebook
// @route   GET /api/notebooks/:id
// @access  Private
const getNotebook = async (req, res) => {
  const notebook = await Notebook.findById(req.params.id)
    .populate('sources')
    .populate('notes');

  if (!notebook) {
    res.status(404);
    throw new Error('Notebook not found');
  }

  // Check for user
  if (notebook.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  // Update lastOpenedAt
  notebook.lastOpenedAt = Date.now();
  await notebook.save();

  res.status(200).json(notebook);
};

// @desc    Update notebook
// @route   PUT /api/notebooks/:id
// @access  Private
const updateNotebook = async (req, res) => {
  const notebook = await Notebook.findById(req.params.id);

  if (!notebook) {
    res.status(404);
    throw new Error('Notebook not found');
  }

  if (notebook.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedNotebook = await Notebook.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(updatedNotebook);
};

// @desc    Delete notebook
// @route   DELETE /api/notebooks/:id
// @access  Private
const deleteNotebook = async (req, res) => {
  const notebook = await Notebook.findById(req.params.id);

  if (!notebook) {
    res.status(404);
    throw new Error('Notebook not found');
  }

  if (notebook.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await notebook.deleteOne();
  
  // Also delete associated notes
  await Note.deleteMany({ notebookId: req.params.id });
  // Currently sources are not deleted, will handle in Source model logic or manually if needed

  res.status(200).json({ id: req.params.id });
};

module.exports = {
  getNotebooks,
  getNotebook,
  createNotebook,
  updateNotebook,
  deleteNotebook
};
