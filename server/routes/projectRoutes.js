const express = require('express');
const router = express.Router();
const { getProjects, getProjectById, createProject, getMyProjects, deleteProject, updateProjectStatus } = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, '..', 'public', 'uploads'));
  },
  filename(req, file, cb) {
    cb(null, `proj-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

router.route('/')
  .get(getProjects)
  .post(protect, upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'document', maxCount: 1 }]), createProject);

router.get('/myprojects', protect, getMyProjects);

router.put('/:id/status', protect, updateProjectStatus);

router.route('/:id')
  .get(getProjectById)
  .delete(protect, deleteProject);

module.exports = router;
