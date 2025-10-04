const SavedJob = require("../models/SavedJob");

// Save a job
exports.saveJob = async (req, res) => {
    try {
        const exists = await SavedJob.findOne({
            job: req.params.jobId,
            jobSeeker: req.user._id
        });

        if (exists) {
            return res.status(400).json({ message: "Job already saved" });
        }

        const saved = await SavedJob.create({
            job: req.params.jobId,
            jobSeeker: req.user._id
        });

        res.status(201).json({ message: "Job saved successfully", saved });

    } catch (error) {
        res.status(500).json({ message: "Failed to save job", error: error.message });
    }
};

// Unsave a job
exports.unsaveJob = async (req, res) => {
    try {
        const deleted = await SavedJob.findOneAndDelete({
            job: req.params.jobId,
            jobSeeker: req.user._id
        });

        if (!deleted) {
            return res.status(404).json({ message: "Saved job not found" });
        }

        res.json({ message: "Job unsaved successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to unsave job", error: error.message });
    }
};

// Get saved jobs for current user
exports.getMySavedJobs = async (req, res) => {
    try {
        const savedJobs = await SavedJob.find({ jobSeeker: req.user._id })
            .populate({
                path: "job",
                populate: {
                    path: "company",
                    select: "name companyName companyLogo"
                }
            });

        res.json({ savedJobs });

    } catch (error) {
        res.status(500).json({ message: "Failed to get saved jobs", error: error.message });
    }
};
