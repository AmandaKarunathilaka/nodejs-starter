// Example route file for Express
// Demonstrates how to define routes in a separate file

const express = require('express');
const router = express.Router();

// GET /api/hello
// Returns a welcome message
router.get('/hello', (req, res) => {
  res.json({ message: 'Hello from Express!' });
});

module.exports = router;
