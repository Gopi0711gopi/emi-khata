const express = require('express');
const router = express.Router();

// Simple auth for demo
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Demo credentials
  if (username === 'admin' && password === 'admin123') {
    res.json({ 
      token: 'demo-token',
      user: { id: 1, username: 'admin', name: 'Administrator' }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

module.exports = router;
