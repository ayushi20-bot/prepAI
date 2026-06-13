const express = require("express");

const router = express.Router();

const evaluateAnswers = require("../utils/evaluateAnswers");
const Interview = require("../models/Interview");

router.post("/evaluate", async (req, res) => {
  try {
    console.log("EVALUATE ROUTE HIT");

    const { questions, answers } = req.body;

    if (
      !answers ||
      Object.values(answers).every(
        (answer) => answer.trim() === ""
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please answer at least one question.",
      });
    }

    const feedback = await evaluateAnswers(
      questions,
      answers
    );

    const scoreMatch = feedback.match(/Score:\s*(\d+)/i);

    console.log("MATCHED SCORE:", scoreMatch);

    const extractedScore = scoreMatch
      ? Number(scoreMatch[1])
      : 0;

    console.log("EXTRACTED SCORE:", extractedScore);

    const savedInterview = await Interview.create({
      userId: "demo-user",
      role: "General",
      questions,
      answers: Object.values(answers),
      feedback,
      score: extractedScore,
    });

    console.log("SAVED INTERVIEW:");
    console.log(savedInterview);

    res.json({
      success: true,
      feedback,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Evaluation failed",
    });
  }
});

router.get("/history", async (req, res) => {
  try {
    const interviews = await Interview.find().sort({
      createdAt: -1,
    });

    res.json(interviews);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Could not fetch history",
    });
  }
});

module.exports = router;