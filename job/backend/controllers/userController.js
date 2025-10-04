const cloudinary = require("../config/cloudinary");
const User = require("../models/User.js");

// @desc Update user profile (name, avatar, company details)
exports.updateProfile = async (req, res) => {
  try {
    // Log for debugging
    console.log('req.body:', req.body);
    console.log('req.files:', req.files);

    // Check if req.body exists
    if (!req.body) {
      return res.status(400).json({ message: 'Request body is missing' });
    }

    // Destructure text fields with defaults
    const {
      name = '',
      companyDescription = '',
      companyName = '',
    } = req.body;

    // Get Cloudinary URLs for uploaded files
    const avatar = req.files?.avatar ? req.files.avatar[0].path : undefined; // Cloudinary URL
    const companyLogo = req.files?.companyLogo ? req.files.companyLogo[0].path : undefined; // Cloudinary URL
    const resume = req.files?.resume ? req.files.resume[0].path : undefined;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Store old file URLs for cleanup if new files are uploaded
    const oldAvatar = user.avatar;
    const oldCompanyLogo = user.companyLogo;
    const oldResume = user.resume;

    // Update fields only if provided
    user.name = name || user.name;
    user.avatar = avatar || user.avatar;
    user.resume = resume || user.resume;

    // If employer, allow updating company info
    if (user.role === 'employer') {
      user.companyName = companyName || user.companyName;
      user.companyDescription = companyDescription || user.companyDescription;
      user.companyLogo = companyLogo || user.companyLogo;
    }

    await user.save();

    // Clean up old files from Cloudinary if new ones were uploaded
    try {
      if (avatar && oldAvatar && oldAvatar !== avatar) {
        const publicId = oldAvatar.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(`uploads/${publicId}`);
      }
      
      if (companyLogo && oldCompanyLogo && oldCompanyLogo !== companyLogo) {
        const publicId = oldCompanyLogo.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(`uploads/${publicId}`);
      }
      
      if (resume && oldResume && oldResume !== resume) {
        const publicId = oldResume.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(`uploads/${publicId}`, { resource_type: 'raw' });
      }
    } catch (cleanupError) {
      console.error('Error cleaning up old files:', cleanupError);
      // Don't fail the request if cleanup fails
    }

    res.json({
      _id: user._id,
      name: user.name,
      avatar: user.avatar,
      role: user.role,
      resume: user.resume || '',
      companyName: user.companyName,
      companyDescription: user.companyDescription,
      companyLogo: user.companyLogo,
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete resume file (Jobseeker only)
exports.deleteResume = async (req, res) => {
  try {
    const { resumeUrl } = req.body;

    if (!resumeUrl) {
      return res.status(400).json({ message: 'Resume URL is required' });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only jobseekers can delete resume' });
    }

    // Extract public_id from Cloudinary URL
    const publicId = resumeUrl.split('/').pop().split('.')[0]; // e.g., "Uploads/filename" -> "filename"

    // Delete file from Cloudinary
    await cloudinary.uploader.destroy(`uploads/${publicId}`, { resource_type: 'raw' }); // Use 'raw' for PDFs

    // Clear the user's resume field
    user.resume = '';
    await user.save();

    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Error deleting resume:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete avatar file
exports.deleteAvatar = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.avatar) {
      return res.status(400).json({ message: 'No avatar to delete' });
    }

    // Extract public_id from Cloudinary URL
    const publicId = user.avatar.split('/').pop().split('.')[0];

    // Delete file from Cloudinary
    await cloudinary.uploader.destroy(`uploads/${publicId}`);

    // Clear the user's avatar field
    user.avatar = '';
    await user.save();

    res.json({ message: 'Avatar deleted successfully' });
  } catch (error) {
    console.error('Error deleting avatar:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete company logo file (Employer only)
exports.deleteCompanyLogo = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'employer') {
      return res.status(403).json({ message: 'Only employers can delete company logo' });
    }

    if (!user.companyLogo) {
      return res.status(400).json({ message: 'No company logo to delete' });
    }

    // Extract public_id from Cloudinary URL
    const publicId = user.companyLogo.split('/').pop().split('.')[0];

    // Delete file from Cloudinary
    await cloudinary.uploader.destroy(`uploads/${publicId}`);

    // Clear the user's company logo field
    user.companyLogo = '';
    await user.save();

    res.json({ message: 'Company logo deleted successfully' });
  } catch (error) {
    console.error('Error deleting company logo:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Get user public details
exports.getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching public profile:', error);
    res.status(500).json({ message: error.message });
  }
};