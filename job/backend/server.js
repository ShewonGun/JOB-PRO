require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");
const jobRoutes = require("./routes/jobRoutes.js");
const applicationRoutes = require("./routes/applicationRoutes.js");
const savedJobRoutes = require("./routes/savedJobsRoutes.js");
const analyticsRoutes = require("./routes/analyticsRoutes.js");
const resumeRoutes = require("./routes/resumeRoutes.js"); 
const { protect } = require("./middlewares/authMiddleware.js");
const sessionRoutes = require("./routes/sessionRoutes.js");
const questionRoutes = require("./routes/questionRoutes.js");
const { generateInterviewQuestions, generateConceptExplanation } = require("./controllers/aiController.js");

const app = express();

// Middleware to handle cors
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }));

// Connect to MongoDB
connectDB();

//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/jobs", jobRoutes)
app.use("/api/applications", applicationRoutes)
app.use("/api/save-jobs", savedJobRoutes)
app.use("/api/analytics", analyticsRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api/resume',resumeRoutes)
app.use("/api/sessions", sessionRoutes)
app.use("/api/questions", questionRoutes)
app.use("/api/ai/generate-questions", protect, generateInterviewQuestions);
app.use("/api/ai/generate-explanation", protect, generateConceptExplanation);


// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads"),{}));

//Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});