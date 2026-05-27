const mongoose =
  require("mongoose");

const quizSchema =
  new mongoose.Schema({

    // =========================
    // USER INFO
    // =========================

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    // =========================
    // QUIZ DATA
    // =========================

    skill: {
      type: String,
    },

    experience: {
      type: String,
    },

    interests: [
      {
        type: String,
      },
    ],

    completionPercentage: {
      type: Number,
    },

    // =========================
    // CREATED TIME
    // =========================

    createdAt: {
      type: Date,
      default: Date.now,
    },

  });

module.exports =
  mongoose.model(
    "QuizResult",
    quizSchema
  );

