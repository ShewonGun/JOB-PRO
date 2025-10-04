const Resume = require('../models/Resume.js');
const cloudinary = require('../config/cloudinary');
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const upload = require("../middlewares/uploadMiddleware.js"); // or wherever you saved it

// Create a specific storage for resume images
const resumeImageStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "resume-images", // Separate folder for resume images
    allowed_formats: ["jpg", "png", "jpeg"],
    resource_type: "image",
    transformation: [
      {
        width: 500,
        height: 500,
        crop: "limit",
        quality: "auto",
        fetch_format: "auto"
      }
    ],
  },
});

// Create upload middleware specifically for resume images
const uploadResumeImage = multer({ 
  storage: resumeImageStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('Received file field name:', file.fieldname);
    
    // Accept any image field for resume images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Helper function to extract public_id from Cloudinary URL
const extractPublicId = (cloudinaryUrl) => {
    if (!cloudinaryUrl) return null;
    
    try {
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

// @desc Upload multiple resume images (thumbnail and profile image)
const uploadResumeImages = async (req, res) => { 
    try {
        uploadResumeImage.fields([
            {name: 'thumbnail', maxCount: 1},
            {name: 'profileImage', maxCount: 1}
        ])(req, res, async (err) => {
            if (err) {
                console.error('Upload error:', err);
                return res.status(400).json({error: err.message});
            } 

            const resumeId = req.params.id;
            const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });

            if (!resume) {
                return res.status(404).json({message: 'Resume not found'});
            }

            const newThumbnail = req.files.thumbnail?.[0];
            const newProfileImage = req.files.profileImage?.[0];

            // Handle thumbnail upload
            if (newThumbnail) {
                // Delete old thumbnail from Cloudinary if exists
                if (resume.thumbnailLink) {
                    const oldPublicId = extractPublicId(resume.thumbnailLink);
                    if (oldPublicId) {
                        try {
                            await cloudinary.uploader.destroy(oldPublicId);
                            console.log('Old thumbnail deleted from Cloudinary:', oldPublicId);
                        } catch (error) {
                            console.error('Error deleting old thumbnail:', error);
                        }
                    }
                }
                
                // Update resume with new thumbnail URL
                resume.thumbnailLink = newThumbnail.path; // Cloudinary URL
            }

            // Handle profile image upload
            if (newProfileImage) {
                // Delete old profile image from Cloudinary if exists
                if (resume.profileInfo?.profilePreviewUrl) {
                    const oldPublicId = extractPublicId(resume.profileInfo.profilePreviewUrl);
                    if (oldPublicId) {
                        try {
                            await cloudinary.uploader.destroy(oldPublicId);
                            console.log('Old profile image deleted from Cloudinary:', oldPublicId);
                        } catch (error) {
                            console.error('Error deleting old profile image:', error);
                        }
                    }
                }
                
                // Initialize profileInfo if it doesn't exist
                if (!resume.profileInfo) {
                    resume.profileInfo = {};
                }
                
                // Update resume with new profile image URL
                resume.profileInfo.profilePreviewUrl = newProfileImage.path; // Cloudinary URL
            }

            // Save the updated resume
            await resume.save();
            
            res.status(200).json({
                message: 'Images uploaded successfully',
                resume: {
                    thumbnailLink: resume.thumbnailLink,
                    profilePreviewUrl: resume.profileInfo?.profilePreviewUrl
                }
            });
        });
    
    } catch (error) {
        console.error('Error uploading resume images:', error);
        res.status(500).json({error: 'An error occurred while uploading images'});
    }
};

// @desc Upload single resume image (either thumbnail or profile image)
const uploadSingleImage = async (req, res) => {
    try {
        uploadResumeImage.single('image')(req, res, async (err) => {
            if (err) {
                console.error('Upload error:', err);
                return res.status(400).json({error: err.message});
            }

            if (!req.file) {
                return res.status(400).json({error: 'No image file provided'});
            }

            const resumeId = req.params.id;
            const imageType = req.body.type; // 'thumbnail' or 'profileImage'

            if (!imageType || !['thumbnail', 'profileImage'].includes(imageType)) {
                return res.status(400).json({error: 'Invalid image type. Must be "thumbnail" or "profileImage"'});
            }

            const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });

            if (!resume) {
                return res.status(404).json({message: 'Resume not found'});
            }

            if (imageType === 'thumbnail') {
                // Delete old thumbnail if exists
                if (resume.thumbnailLink) {
                    const oldPublicId = extractPublicId(resume.thumbnailLink);
                    if (oldPublicId) {
                        try {
                            await cloudinary.uploader.destroy(oldPublicId);
                        } catch (error) {
                            console.error('Error deleting old thumbnail:', error);
                        }
                    }
                }
                
                resume.thumbnailLink = req.file.path;
            } else if (imageType === 'profileImage') {
                // Delete old profile image if exists
                if (resume.profileInfo?.profilePreviewUrl) {
                    const oldPublicId = extractPublicId(resume.profileInfo.profilePreviewUrl);
                    if (oldPublicId) {
                        try {
                            await cloudinary.uploader.destroy(oldPublicId);
                        } catch (error) {
                            console.error('Error deleting old profile image:', error);
                        }
                    }
                }
                
                // Initialize profileInfo if it doesn't exist
                if (!resume.profileInfo) {
                    resume.profileInfo = {};
                }
                
                resume.profileInfo.profilePreviewUrl = req.file.path;
            }

            await resume.save();

            res.status(200).json({
                message: `${imageType} uploaded successfully`,
                imageUrl: req.file.path,
                resume: {
                    thumbnailLink: resume.thumbnailLink,
                    profilePreviewUrl: resume.profileInfo?.profilePreviewUrl
                }
            });
        });
    } catch (error) {
        console.error('Error uploading single image:', error);
        res.status(500).json({error: 'An error occurred while uploading image'});
    }
};

// @desc Delete specific resume image
const deleteResumeImage = async (req, res) => {
    try {
        const resumeId = req.params.id;
        const imageType = req.params.type; // 'thumbnail' or 'profileImage'

        if (!['thumbnail', 'profileImage'].includes(imageType)) {
            return res.status(400).json({error: 'Invalid image type. Must be "thumbnail" or "profileImage"'});
        }

        const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });

        if (!resume) {
            return res.status(404).json({message: 'Resume not found'});
        }

        let imageUrl = null;
        let deletedFromCloudinary = false;

        if (imageType === 'thumbnail' && resume.thumbnailLink) {
            imageUrl = resume.thumbnailLink;
            const publicId = extractPublicId(resume.thumbnailLink);
            
            if (publicId) {
                try {
                    const result = await cloudinary.uploader.destroy(publicId);
                    deletedFromCloudinary = result.result === 'ok';
                    console.log('Cloudinary deletion result:', result);
                } catch (error) {
                    console.error('Error deleting from Cloudinary:', error);
                }
            }
            
            resume.thumbnailLink = null;
        } else if (imageType === 'profileImage' && resume.profileInfo?.profilePreviewUrl) {
            imageUrl = resume.profileInfo.profilePreviewUrl;
            const publicId = extractPublicId(resume.profileInfo.profilePreviewUrl);
            
            if (publicId) {
                try {
                    const result = await cloudinary.uploader.destroy(publicId);
                    deletedFromCloudinary = result.result === 'ok';
                    console.log('Cloudinary deletion result:', result);
                } catch (error) {
                    console.error('Error deleting from Cloudinary:', error);
                }
            }
            
            resume.profileInfo.profilePreviewUrl = null;
        } else {
            return res.status(404).json({message: `No ${imageType} found for this resume`});
        }

        await resume.save();

        res.status(200).json({
            message: `${imageType} deleted successfully`,
            deletedUrl: imageUrl,
            deletedFromCloudinary
        });
    } catch (error) {
        console.error('Error deleting resume image:', error);
        res.status(500).json({error: 'An error occurred while deleting image'});
    }
};

module.exports = {
    uploadResumeImages,
    uploadSingleImage,
    deleteResumeImage
};