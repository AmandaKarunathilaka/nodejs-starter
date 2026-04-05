const express = require('express'); // import express framework
const router = express.Router(); // create a mini router as a seperate module for handle routes

router.get('/hello', (req, res) => {
  res.json({ message: 'Hello, My name is Amanda Karunathilaka!' });
});
// /hello is the end point path
// req - request
// res - response

module.exports = router; // export router, it can be use in another file