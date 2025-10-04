const express = require('express');
const {createSession, getSessionById, getMySessions, deleteSession, updateSession} = require('../controllers/sessionController.js');
const {protect} = require('../middlewares/authMiddleware.js');

const router = express.Router();

router.post('/create', protect, createSession); // Create a new session
router.get('/my-sessions', protect, getMySessions); // Get all sessions for the authenticated user
router.get('/:id', protect, getSessionById); // Get session by ID
router.put('/:id', protect, updateSession); // Update a session by ID
router.delete('/:id', protect, deleteSession); // Delete a session by ID

module.exports = router;