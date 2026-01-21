const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  message: String,
  sentiment: String,
  score: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Feedback", FeedbackSchema);
