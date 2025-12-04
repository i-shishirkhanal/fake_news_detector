const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyzeController');

router.post('/analyze-url', analyzeController.analyzeUrl);
router.post('/analyze-text', analyzeController.analyzeText);

module.exports = router;
