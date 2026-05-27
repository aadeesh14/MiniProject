const express = require("express");

const router = express.Router();

const QuizResult =
  require("../models/QuizResult");

// =====================================
// SAVE QUIZ RESULT
// =====================================

router.post(
  "/save-result",

  async (req, res) => {

    try {

      const result =
        new QuizResult(req.body);

      await result.save();

      res.status(201).json({
        success: true,
        message:
          "Quiz Result Saved Successfully",
        data: result,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

// =====================================
// GET ALL QUIZ RESULTS
// =====================================

router.get(
  "/all-results",

  async (req, res) => {

    try {

      const results =
        await QuizResult.find();

      res.status(200).json({
        success: true,
        count: results.length,
        data: results,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
        error: error.message,
      });
    }
  }
);

module.exports = router;
