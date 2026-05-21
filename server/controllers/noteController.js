const Note = require('../models/Note');
const Notebook = require('../models/Notebook');

// @desc    Get notes for a notebook
// @route   GET /api/notes/:notebookId
// @access  Private
const getNotes = async (req, res) => {
  // Verify notebook exists and belongs to user
  const notebook = await Notebook.findById(req.params.notebookId);
  if (!notebook || notebook.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Notebook not found or not authorized');
  }

  const notes = await Note.find({ notebookId: req.params.notebookId }).sort('-createdAt');
  res.status(200).json(notes);
};

// @desc    Create a note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  const { notebookId, title, content, tags, color, aiGenerated } = req.body;

  if (!notebookId || !title) {
    res.status(400);
    throw new Error('Please add notebookId and title');
  }

  // Verify notebook
  const notebook = await Notebook.findById(notebookId);
  if (!notebook || notebook.userId.toString() !== req.user.id) {
    res.status(404);
    throw new Error('Notebook not found or not authorized');
  }

  const note = await Note.create({
    notebookId,
    userId: req.user.id,
    title,
    content: content || '',
    tags: tags || [],
    color,
    aiGenerated: aiGenerated || false
  });

  // Add to notebook's notes array
  notebook.notes.push(note._id);
  await notebook.save();

  res.status(201).json(note);
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  if (note.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedNote = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(updatedNote);
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  if (note.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  // Remove from notebook's notes array
  const notebook = await Notebook.findById(note.notebookId);
  if (notebook) {
    notebook.notes = notebook.notes.filter(n => n.toString() !== note._id.toString());
    await notebook.save();
  }

  await note.deleteOne();
  res.status(200).json({ id: req.params.id });
};

// @desc    Toggle pin status
// @route   POST /api/notes/:id/pin
// @access  Private
const togglePin = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  if (note.userId.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  note.isPinned = !note.isPinned;
  await note.save();

  res.status(200).json(note);
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  togglePin
};
