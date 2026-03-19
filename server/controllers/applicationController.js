const Application = require('../models/Application');
const Project = require('../models/Project');

// @desc    Apply to a project
// @route   POST /api/applications/:projectId
const applyToProject = async (req, res) => {
  try {
    const { comment } = req.body;
    const project = await Project.findById(req.params.projectId);
    
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.status === 'Closed') return res.status(400).json({ message: 'This project is closed and no longer accepting applications' });
    if (project.creator.toString() === req.user._id.toString()) {
       return res.status(400).json({ message: 'Cannot apply to your own project' });
    }

    const alreadyApplied = await Application.findOne({ project: project._id, applicant: req.user._id });
    if (alreadyApplied) return res.status(400).json({ message: 'Already applied' });

    const application = new Application({
      project: project._id,
      applicant: req.user._id,
      comment,
      resumeUrl: req.file ? `/uploads/${req.file.filename}` : req.user.resumeUrl
    });

    const savedApp = await application.save();
    res.status(201).json(savedApp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applications for a project (Creator only)
// @route   GET /api/applications/project/:projectId
const getProjectApplications = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ project: project._id }).populate('applicant', 'name email skills bio resumeUrl');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status (Accept/Reject)
// @route   PUT /api/applications/:id/status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('project').populate('applicant');
    
    if (!application) return res.status(404).json({ message: 'Application not found' });
    if (application.project.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    application.status = status;
    const updatedApp = await application.save();

    // Trigger Email Notification to applicant
    const sendEmail = require('../utils/sendEmail');
    try {
      await sendEmail({
        email: application.applicant.email,
        subject: `Application ${status} - Code Circle`,
        message: `Your application for the project "${application.project.title}" has been ${status}.`
      });
    } catch (err) {
      console.error('Email could not be sent', err);
    }

    res.json(updatedApp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's sent applications
// @route   GET /api/applications/myapplications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id }).populate({
      path: 'project',
      select: 'title status creator thumbnailUrl',
      populate: { path: 'creator', select: 'name' }
    });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyToProject, getProjectApplications, updateApplicationStatus, getMyApplications };
