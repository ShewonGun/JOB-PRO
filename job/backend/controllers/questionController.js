const Question = require("../models/Question.js");
const Session = require("../models/Session.js");

// Add additional questions to a session
exports.addQuestionsToSession = async (req, res) => {
    try {
        const { sessionId, questions } = req.body;

        if (!sessionId || !questions || !Array.isArray(questions)) {
            return res.status(400).json({ success: false, message: "Invalid request data" });
        }

        const session = await Session.findById(sessionId);
        if (!session) {
            return res.status(404).json({ success: false, message: "Session not found" });
        }

        const createdQuestions = await Question.insertMany(questions.map(q => ({
            session: sessionId,
            question: q.question,
            answer: q.answer,
        })));

        session.questions.push(...createdQuestions.map(q => q._id));
        await session.save();

        res.status(201).json({
            success: true,
            message: "Questions added successfully",
            questions: createdQuestions,
        });

    } catch (error) {
        console.error("Error adding questions to session:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}

// Pin or unpin a question
exports.togglePinQuestion = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({ success: false, message: "Question not found" });
        }

        question.isPinned = !question.isPinned;
        await question.save();

        res.status(200).json({
            success: true,
            message: question.isPinned ? "Question pinned successfully" : "Question unpinned successfully",
            question,
        });
        
    } catch (error) {
        console.error("Error toggling question pin:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}

// Update a question's note
exports.updateQuestionNote = async (req, res) => {
    try {
        const {note} = req.body;
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({ success: false, message: "Question not found" });
        }

        question.note = note || '';
        await question.save();

        res.status(200).json({
            success: true,
            message: "Question note updated successfully",
            question,
        });
        
    } catch (error) {
        console.error("Error updating question note:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}



