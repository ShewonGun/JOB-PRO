const express = require("express");
const {togglePinQuestion, updateQuestionNote, addQuestionsToSession} = require("../controllers/questionController.js");
const {protect} = require("../middlewares/authMiddleware.js");

const router = express.Router();

router.post("/add", protect, addQuestionsToSession); // Add questions to a session
router.post("/:id/pin", protect, togglePinQuestion); // Toggle pin status of a question
router.post("/:id/note", protect, updateQuestionNote); // Update question note

module.exports = router;
