const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadmw");
const extractTextFromPDF = require("../utils/extractText");
const cleanResumeText = require("../utils/cleanResumeText");
const generateQuestions = require("../utils/generateQuestions");

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    // check if file exists
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const filePath = req.file.path;

    const rawText = await extractTextFromPDF(filePath);

    const extractedText = cleanResumeText(rawText);

    const questions = await generateQuestions(extractedText);

    console.log(extractedText);

    res.json({
      success: true,
      message: "Resume uploaded successfully",
      questions,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error parsing resume",
    });
  }
});

module.exports = router;