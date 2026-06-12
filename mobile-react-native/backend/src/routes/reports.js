const express = require('express');
const db = require('../database');
const router = express.Router();

// Dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const stats = await db.getDashboardStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
