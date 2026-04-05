// Main entry point for the Node.js + Express starter project
// This file sets up a basic Express server

const express = require('express');
const exampleRoutes = require('./routes/example');
const aknameRoutes = require('./routes/amanda');

const app = express();
const PORT = 3000; // server run on this port

// Middleware to parse JSON bodies
app.use(express.json()); // allow server to read JSON data from request

// Mount example routes under /api
app.use('/api', exampleRoutes);
app.use('api', aknameRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the Node.js + Express Starter Project!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
