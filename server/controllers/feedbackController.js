// feedbackController.js

const Feedback = require('../models/feedbackModel');
const Sentiment = require('sentiment');
const sentiment = new Sentiment();

// POST /api/feedback/submit
const submitFeedback = async (req, res) => {
  try {
    const { message } = req.body;
    console.log('Authenticated user:', req.user);

   if (!req.user || !req.user.email) {
  return res.status(401).json({ msg: 'Unauthorized: Email missing in token' });
}
const email = req.user.email;


    const result = sentiment.analyze(message);
    const sentimentLabel =
      result.score > 0 ? 'positive' : result.score < 0 ? 'negative' : 'neutral';

    const feedback = new Feedback({
  email,
  feedback: message, // ✅ save under correct field name
  sentiment: sentimentLabel,
});


    await feedback.save();
    console.log('Feedback saved to DB:', feedback);
    res.status(201).json({ msg: 'Feedback submitted successfully', sentiment: sentimentLabel });
}catch (error) {
  console.error('Submit Feedback Error:', error); // ✅ Add this line
  res.status(500).json({ msg: 'Error submitting feedback', error: error.message });
}
};

// GET /api/feedback/all
const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ msg: 'Error retrieving feedbacks', error });
  }
};

// GET /api/feedback/sentiment-stats
const getSentimentStats = async (req, res) => {
  try {
    const stats = await Feedback.aggregate([
      { $group: { _id: "$sentiment", count: { $sum: 1 } } }
    ]);
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching sentiment stats', error });
  }
};

module.exports = {
  submitFeedback,
  getAllFeedbacks,
  getSentimentStats
};
