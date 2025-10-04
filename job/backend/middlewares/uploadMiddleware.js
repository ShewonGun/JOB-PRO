const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "uploads", // Folder name in Cloudinary
    allowed_formats: ["jpg", "png", "jpeg", "pdf"],
    resource_type: "auto", // allow image + pdf
    transformation: [
      {
        width: 500,
        height: 500,
        crop: "limit",
        quality: "auto",
        fetch_format: "auto"
      }
    ], // Optimize images
  },
});

const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file types
    if (file.fieldname === 'avatar' || file.fieldname === 'companyLogo' || 
        file.fieldname === 'thumbnail' || file.fieldname === 'profileImage' || 
        file.fieldname === 'image') {
      // For images, accept only jpg, jpeg, png
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Avatar, company logo, thumbnail, and profile images must be image files'), false);
      }
    } else if (file.fieldname === 'resume') {
      // For resume, accept PDF files
      if (file.mimetype === 'application/pdf') {
        cb(null, true);
      } else {
        cb(new Error('Resume must be a PDF file'), false);
      }
    } else {
      cb(new Error('Unexpected field'), false);
    }
  }
});

module.exports = upload;
