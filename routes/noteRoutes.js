const express = require('express');
const Note = require('../models/Note');
const appEmitter = require('../EventEmitter');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all notes routes
router.use(verifyToken);

// POST /api/notes - Create a note
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await Note.create({
      title,
      content,
      owner: req.user.id
    });

    appEmitter.emit('noteCreated', note);
    return res.status(201).json(note);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET /api/notes - Get all notes for logged-in user
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ owner: req.user.id });
    return res.status(200).json(notes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// PUT /api/notes/:id - Update a note
router.put('/:id', async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { title: req.body.title, content: req.body.content },
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note not found' });
    return res.status(200).json(note);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// DELETE /api/notes/:id - Delete a note
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    return res.status(200).json({ message: 'Note deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;