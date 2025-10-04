const express = require("express");
const {
  updateProfile,
  deleteResume,
  deleteAvatar,
  deleteCompanyLogo,
  getPublicProfile,
} = require("../controllers/userController.js");
const { protect } = require("../middlewares/authMiddleware.js");
const upload = require("../middlewares/uploadMiddleware.js"); // <-- add

const router = express.Router();

// If you want to accept multiple fields (avatar, companyLogo, resume):
router.put("/profile", protect, upload.fields([
  { name: "avatar", maxCount: 1 },
    { name: "companyLogo", maxCount: 1 },
    { name: "resume", maxCount: 1 }
]), updateProfile);

router.delete("/resume", protect, deleteResume);
router.delete("/avatar", protect, deleteAvatar);
router.delete("/company-logo", protect, deleteCompanyLogo);

// Public Routes
router.get("/:id", getPublicProfile);

module.exports = router;
