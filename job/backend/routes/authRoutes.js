const express = require("express")

const {register, login, getMe, getUserProfile} = require("../controllers/authController.js")
const {protect} = require("../middlewares/authMiddleware.js")
const upload = require("../middlewares/uploadMiddleware.js")

const router = express.Router()

router.post("/register", upload.single("avatar"), register)
router.post("/login", login)
router.get("/me", protect, getMe)

router.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file || !req.file.path) {
    return res.status(400).json({ message: "Image upload failed" });
  }

  res.status(200).json({ url: req.file.path }); // Cloudinary gives `path` as secure URL
});

router.get("/profile", protect, getUserProfile);


module.exports = router
