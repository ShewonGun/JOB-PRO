
const Session = require('../models/Session');
const Question = require('../models/Question');
const axios = require('axios');
const JSON5 = require('json5');
const { questionAnswerPrompt } = require('../utils/prompts');

// @desc Create a new session
exports.createSession = async (req, res) => {
    try {
        console.log('Create session request body:', req.body);
        const { role, experience, topicToFocus, description, questions, numberOfQuestions = 10 } = req.body;
        const userId = req.user._id;

        // Validate required fields
        if (!role || !experience || !topicToFocus) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: role, experience, and topicToFocus are required'
            });
        }

        // If no questions provided, generate using GitHub AI API
        let generatedQuestions = questions;
        if (!questions || !Array.isArray(questions) || questions.length === 0) {
            try {
                const promptData = questionAnswerPrompt(role, experience, topicToFocus, numberOfQuestions);
                const promptText = promptData.prompt;
                const response = await axios.post('https://models.github.ai/inference/chat/completions', {
                    messages: [
                        {
                            role: 'user',
                            content: promptText
                        }
                    ],
                    model: 'gpt-4o-mini',
                    temperature: 0.7,
                    max_tokens: 2000
                }, {
                    headers: {
                        'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                });
                const result = response.data;
                if (!result || !result.choices || !Array.isArray(result.choices) || result.choices.length === 0) {
                    throw new Error('AI API did not return choices array');
                }
                let rawText = result.choices[0]?.message?.content || '';
                let parsed;
                try {
                    parsed = JSON.parse(rawText);
                } catch (e) {
                    // Clean and try JSON5
                    const cleanedText = rawText
                        .replace(/^```json\s*/i, '')
                        .replace(/```\s*$/i, '')
                        .replace(/\r\n/g, '\n')
                        .replace(/\\n/g, '\n')
                        .replace(/\\"/g, '"')
                        .replace(/\\'/g, "'")
                        .replace(/\\\\/g, '\\')
                        .trim();
                    parsed = JSON5.parse(cleanedText);
                }
                generatedQuestions = parsed;
            } catch (aiError) {
                console.error('AI question generation failed:', aiError);
                return res.status(500).json({ success: false, message: 'Failed to generate questions', error: aiError.message });
            }
        }

        // Create a new session
        const session = await Session.create({
            user: userId,
            role,
            experience,
            topicToFocus,
            description,
        });

        // Save questions to DB
        let questionDocs = [];
        if (generatedQuestions && Array.isArray(generatedQuestions) && generatedQuestions.length > 0) {
            questionDocs = await Promise.all(generatedQuestions.map(async (q) => {
                const question = await Question.create({
                    session: session._id,
                    question: q.question,
                    answer: q.answer,
                });
                return question._id;
            }));
        }
        session.questions = questionDocs;
        await session.save();

        console.log('Session created successfully:', session._id);

        res.status(201).json({
            success: true,
            message: 'Session created successfully',
            session,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// Get my sessions
exports.getMySessions = async (req, res) => {
    try {
        const sessions = await Session.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .populate('questions');

        res.status(200).json({
            success: true,
            sessions
        });
        
    } catch (error) {
        console.error('Error fetching sessions:', error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// Get session by ID
exports.getSessionById = async (req, res) => {
    try {
        const session = await Session.findById(req.params.id)
            .populate({
                path: "questions",
                options: { sort: {isPinned: -1, createdAt: -1 } }
            })
            .exec();

        if (!session) {
            return res.status(404).json({
                success: false,
                message: 'Session not found'
            });
        }

        res.status(200).json({success: true, session});
        
    } catch (error) {
        console.error('Error fetching session by ID:', error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// @desc Update a session by ID
exports.updateSession = async (req, res) => {
    try {
        console.log('Update session request body:', req.body);
        const { role, experience, topicToFocus, description, regenerateQuestions, numberOfQuestions } = req.body;
        const sessionId = req.params.id;
        const userId = req.user._id;

        // Find the session
        const session = await Session.findById(sessionId);
        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }

        // Check if user owns the session
        if (session.user.toString() !== userId.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to update this session' });
        }

        // Update session fields
        if (role) session.role = role;
        if (experience) session.experience = experience;
        if (topicToFocus) session.topicToFocus = topicToFocus;
        if (description !== undefined) session.description = description;

        // If regenerateQuestions is true, delete old questions and generate new ones
        if (regenerateQuestions) {
            console.log('Regenerating questions for session:', sessionId);
            
            // Delete old questions
            await Question.deleteMany({ session: sessionId });
            
            // Generate new questions using AI
            let newQuestions = [];
            try {
                const axios = require('axios');
                const JSON5 = require('json5');
                const { questionAnswerPrompt } = require('../utils/prompts');
                const promptData = questionAnswerPrompt(session.role, session.experience, session.topicToFocus, numberOfQuestions || 10);
                const promptText = promptData.prompt;
                const response = await axios.post('https://models.github.ai/inference/chat/completions', {
                    messages: [
                        {
                            role: 'user',
                            content: promptText
                        }
                    ],
                    model: 'gpt-4o-mini',
                    temperature: 0.7,
                    max_tokens: 2000
                }, {
                    headers: {
                        'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                });
                const result = response.data;
                if (!result || !result.choices || !Array.isArray(result.choices) || result.choices.length === 0) {
                    throw new Error('AI API did not return choices array');
                }
                let rawText = result.choices[0]?.message?.content || '';
                let questionsData;
                try {
                    questionsData = JSON.parse(rawText);
                } catch (e) {
                    const cleanedText = rawText
                        .replace(/^```json\s*/i, '')
                        .replace(/```\s*$/i, '')
                        .replace(/\r\n/g, '\n')
                        .replace(/\\n/g, '\n')
                        .replace(/\\"/g, '"')
                        .replace(/\\'/g, "'")
                        .replace(/\\\\/g, '\\')
                        .trim();
                    questionsData = JSON5.parse(cleanedText);
                }
                // Create new question documents
                const questionDocs = await Promise.all(questionsData.map(async (q) => {
                    const question = await Question.create({
                        session: sessionId,
                        question: q.question,
                        answer: q.answer,
                    });
                    return question._id;
                }));
                session.questions = questionDocs;
                console.log(`Generated ${questionDocs.length} new questions`);
            } catch (aiError) {
                console.error('Error generating new questions:', aiError);
                // Continue with session update even if question generation fails
                session.questions = [];
            }
        }

        await session.save();

        // Populate questions for response
        await session.populate('questions');

        console.log('Session updated successfully:', sessionId);

        res.status(200).json({
            success: true,
            message: 'Session updated successfully',
            session
        });

    } catch (error) {
        console.error('Error updating session:', error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// @desc Delete a session by ID
exports.deleteSession = async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }

        if(session.user.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this session' });
        }

        await Question.deleteMany({ session: session._id });

        await session.deleteOne()

        res.status(200).json({ success: true, message: 'Session deleted successfully' });
        
    } catch (error) {
        console.error('Error deleting session:', error);
        res.status(500).json({ success: false, message: error.message });
    }
}