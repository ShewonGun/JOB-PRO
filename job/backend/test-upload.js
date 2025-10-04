const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create a simple test server to verify our upload setup
const app = express();
const upload = require('./middlewares/uploadMiddleware');

// Test route to check if upload middleware works
app.post('/test-upload', upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'companyLogo', maxCount: 1 },
  { name: 'resume', maxCount: 1 }
]), (req, res) => {
  try {
    console.log('req.body:', req.body);
    console.log('req.files:', req.files);
    
    const response = {
      message: 'Upload test successful',
      body: req.body,
      files: {}
    };
    
    if (req.files) {
      Object.keys(req.files).forEach(key => {
        response.files[key] = {
          filename: req.files[key][0].filename,
          path: req.files[key][0].path,
          size: req.files[key][0].size,
          mimetype: req.files[key][0].mimetype
        };
      });
    }
    
    res.json(response);
  } catch (error) {
    console.error('Upload test error:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
  console.log('Test upload endpoint: POST /test-upload');
  console.log('Send files with field names: avatar, companyLogo, resume');
});
