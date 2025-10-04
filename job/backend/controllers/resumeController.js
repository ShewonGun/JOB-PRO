const fs = require("node:fs");
const path = require("node:path");
const Resume = require("../models/Resume.js");
const cloudinary = require("../config/cloudinary");

// @desc Create a new resume
exports.createResume = async (req, res) => {
    try {
        const {title} = req.body;

        //Default template
        const defaultResumeData = {
            profileInfo: {
                profileImg:null,
                previewUrl: '',
                fullName: '',
                designation: '',
                summary: '',
            },
            contactInfo: {
                email: '',
                phone: '',
                location: '',
                linkedIn: '',
                github: '',
                website: '',
            },
            workExperience: [{
                company: '',
                role: '',
                startDate:'',
                endDate: '',
                description: '',
            }],
            education: [{
                degree: '',
                institution: '',
                startDate: '',
                endDate: '',
            }],
            skills: [{
                name: '',
                progress: 0
            }],
            projects: [{
                title: '',
                description: '',
                github: '',
                liveDemo: '',
            }],
            certifications: [{
                title: '',
                issuer: '',
                year: '',
            }],
            languages: [{
                name: '',
                progress: 0
            }],
            interests:[""]
        };

        const newResume = await Resume.create({
            userId: req.user._id,
            title,
            ...defaultResumeData
        });
        
        res.status(201).json(newResume);


    } catch (error) {
        console.error('Error creating resume:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all resumes for the authenticated user
exports.getUserResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user._id }).sort({updatedAt: -1});
        res.status(200).json(resumes);
        
    } catch (error) {
        res.status(500).json({ message: "Failed to get resume", error: error.message });
    }
}

// @desc Get a resume by ID
exports.getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        res.status(200).json(resume);
    } catch (error) {
        res.status(500).json({ message: "Failed to get resume", error: error.message });
    }
}

// @desc Update a resume by ID
exports.updateResume = async (req, res) => {
    try {
        const resumeId = req.params.id;
        const userId = req.user._id;
        
        // Find the resume first
        const existingResume = await Resume.findOne({_id: resumeId, userId: userId});

        if (!existingResume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        // Create a clean update object, excluding sensitive fields
        const updateData = { ...req.body };
        delete updateData._id;
        delete updateData.userId;
        delete updateData.__v;
        delete updateData.createdAt;

        // Use findOneAndUpdate instead of save() to avoid version conflicts
        const updatedResume = await Resume.findOneAndUpdate(
            { _id: resumeId, userId: userId },
            { $set: updateData },
            { 
                new: true, // Return the updated document
                runValidators: true // Run schema validators
            }
        );

        if (!updatedResume) {
            return res.status(404).json({ message: "Resume not found or update failed" });
        }

        res.status(200).json(updatedResume);
        
    } catch (error) {
        console.error('Error updating resume:', error);
        res.status(500).json({ 
            message: "Failed to update resume", 
            error: error.message,
            details: error.name === 'ValidationError' ? error.errors : undefined
        });
    }
}

// @desc Delete a resume by ID
exports.deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({_id: req.params.id, userId: req.user._id});
        
        if(!resume){
            return res.status(404).json({ message: "Resume not found" });
        }
        
        // Helper function to extract public_id from Cloudinary URL
        const extractPublicId = (cloudinaryUrl) => {
            if (!cloudinaryUrl) return null;
            
            try {
                // Cloudinary URL format: https://res.cloudinary.com/cloud_name/image/upload/v1234567890/folder/filename.ext
                // or: https://res.cloudinary.com/cloud_name/image/upload/folder/filename.ext
                const urlParts = cloudinaryUrl.split('/');
                const uploadIndex = urlParts.indexOf('upload');
                
                if (uploadIndex === -1) return null;
                
                // Get everything after 'upload/'
                const pathAfterUpload = urlParts.slice(uploadIndex + 1).join('/');
                
                // Remove version if present (starts with 'v' followed by numbers)
                const pathWithoutVersion = pathAfterUpload.replace(/^v\d+\//, '');
                
                // Remove file extension
                const publicId = pathWithoutVersion.replace(/\.[^/.]+$/, '');
                
                return publicId;
            } catch (error) {
                console.error('Error extracting public_id from URL:', cloudinaryUrl, error);
                return null;
            }
        };

        // Delete images from Cloudinary
        const imagesToDelete = [];
        
        // Add thumbnailLink if exists
        if (resume.thumbnailLink) {
            const publicId = extractPublicId(resume.thumbnailLink);
            if (publicId) {
                imagesToDelete.push(publicId);
            }
        }
        
        // Add profilePreviewUrl if exists
        if (resume.profileInfo && resume.profileInfo.profilePreviewUrl) {
            const publicId = extractPublicId(resume.profileInfo.profilePreviewUrl);
            if (publicId) {
                imagesToDelete.push(publicId);
            }
        }
        
        // Delete images from Cloudinary in parallel
        if (imagesToDelete.length > 0) {
            try {
                const deletePromises = imagesToDelete.map(publicId => 
                    cloudinary.uploader.destroy(publicId)
                );
                
                const deleteResults = await Promise.allSettled(deletePromises);
                
                // Log results for debugging
                deleteResults.forEach((result, index) => {
                    if (result.status === 'fulfilled') {
                        console.log(`Successfully deleted image ${imagesToDelete[index]} from Cloudinary:`, result.value);
                    } else {
                        console.error(`Failed to delete image ${imagesToDelete[index]} from Cloudinary:`, result.reason);
                    }
                });
            } catch (error) {
                console.error('Error deleting images from Cloudinary:', error);
                // Continue with resume deletion even if image deletion fails
            }
        }

        // Delete the resume from database
        const deleted = await Resume.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Resume not found" });
        }
        
        res.status(200).json({ 
            message: "Resume deleted successfully",
            deletedImages: imagesToDelete.length
        });

        
    } catch (error) {
        console.error('Error deleting resume:', error);
        res.status(500).json({ message: "Failed to delete resume", error: error.message });
    }
}