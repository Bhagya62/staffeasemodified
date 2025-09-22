//feedbackModel.js
const express = require('express');
const router = express.Router();
const { submitFeedback, getAllFeedbacks, getSentimentStats } = require('../controllers/feedbackController');
const authenticate = require('../middleware/authenticate'); // ✅ must be correct path

router.post('/submit', authenticate, submitFeedback);
router.get('/all', authenticate, getAllFeedbacks);
router.get('/sentiment-stats', authenticate, getSentimentStats);

module.exports = router;
