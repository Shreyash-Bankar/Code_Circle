const express = require('express');
const router = express.Router();
const { applyToProject, getProjectApplications, updateApplicationStatus, getMyApplications } = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename(req, file, cb) {
    cb(null, `app-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

router.post('/:projectId', protect, upload.single('resume'), applyToProject);
router.get('/project/:projectId', protect, getProjectApplications);
router.put('/:id/status', protect, updateApplicationStatus);
router.get('/myapplications', protect, getMyApplications);

module.exports = router;
