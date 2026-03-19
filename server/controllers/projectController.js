const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
const getProjects = async (req, res) => {
  try {
    const keyword = req.query.keyword ? {
      $or: [
        { title: { $regex: req.query.keyword, $options: 'i' } },
        { requiredSkills: { $regex: req.query.keyword, $options: 'i' } }
      ]
    } : {};
    
    // Only return projects that are Open
    const projects = await Project.find({ ...keyword, status: 'Open' }).populate('creator', 'name email');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('creator', 'name email bio skills');
    if (project) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a project
// @route   POST /api/projects
const createProject = async (req, res) => {
  try {
    const { title, description, requiredSkills, status } = req.body;

    const project = new Project({
      title,
      description,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : requiredSkills.split(',').map(s=>s.trim()),
      status: status || 'Open',
      creator: req.user._id,
      thumbnailUrl: req.files?.thumbnail ? `/uploads/${req.files.thumbnail[0].filename}` : '',
      docUrl: req.files?.document ? `/uploads/${req.files.document[0].filename}` : ''
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's created projects
// @route   GET /api/projects/myprojects
const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({ creator: req.user._id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    // Check if user is creator
    if (project.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to delete this project' });
    }
    
    await project.deleteOne();
    res.json({ message: 'Project removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project status
// @route   PUT /api/projects/:id/status
const updateProjectStatus = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    // Check if user is creator
    if (project.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to update this project' });
    }
    
    project.status = req.body.status;
    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProjects, getProjectById, createProject, getMyProjects, deleteProject, updateProjectStatus };
