const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");
const Sentiment = require("sentiment");

const sentiment = new Sentiment();

/* POST feedback */
router.post("/", async (req, res) => {
  const { message } = req.body;

  const result = sentiment.analyze(message);

  let sentimentLabel =
    result.score > 0 ? "Positive" :
    result.score < 0 ? "Negative" :
    "Neutral";

  const feedback = new Feedback({
    message,
    sentiment: sentimentLabel,
    score: result.score
  });

  await feedback.save();

  res.json(feedback);
});

/* GET sentiment summary */
router.get("/summary", async (req, res) => {
  const feedbacks = await Feedback.find();

  const summary = {
    positive: feedbacks.filter(f => f.sentiment === "Positive").length,
    negative: feedbacks.filter(f => f.sentiment === "Negative").length,
    neutral: feedbacks.filter(f => f.sentiment === "Neutral").length
  };

  res.json(summary);
});

/* GET all feedback (Admin) */
router.get("/all", async (req, res) => {
  const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  res.json(feedbacks);
});

module.exports = router;
