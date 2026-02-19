const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/storage');

// Generate simple unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// GET /members - List all members
router.get('/', (req, res) => {
  try {
    const data = readData();
    res.json(data.members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /members - Add a new member (no duplicates)
router.post('/', (req, res) => {
  try {
    const { name } = req.body;
    if (!name || typeof name !== 'string') {
      return res.status(400).json({ error: 'Name is required' });
    }
    const trimmedName = name.trim();
    if (!trimmedName) {
      return res.status(400).json({ error: 'Name cannot be empty' });
    }
    const data = readData();
    const exists = data.members.some(
      (m) => m.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      return res.status(400).json({ error: 'Member with this name already exists' });
    }
    const member = {
      id: generateId(),
      name: trimmedName,
    };
    data.members.push(member);
    writeData(data);
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /members/:id - Delete a member (id from URL, decoded)
router.delete('/:id', (req, res) => {
  try {
    const id = decodeURIComponent(req.params.id);
    const data = readData();
    if (!Array.isArray(data.members)) {
      data.members = [];
    }
    const idx = data.members.findIndex((m) => String(m.id) === String(id));
    if (idx === -1) {
      return res.status(404).json({ error: 'Member not found' });
    }
    const removedId = data.members[idx].id;
    data.members.splice(idx, 1);
    data.expenses = (data.expenses || []).filter((e) => e.paidBy !== removedId);
    writeData(data);
    res.json({ deleted: removedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
