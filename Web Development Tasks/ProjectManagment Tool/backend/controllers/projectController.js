const Project = require('../models/Project');




const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user._id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const createProject = async (req, res) => {
  const { title, description } = req.body;

  try {
    const project = new Project({
      title,
      description,
      owner: req.user._id,
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};




const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project && project.owner.toString() === req.user._id.toString()) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const updateProject = async (req, res) => {
  const { title, description } = req.body;

  try {
    const project = await Project.findById(req.params.id);

    if (project && project.owner.toString() === req.user._id.toString()) {
      project.title = title || project.title;
      project.description = description || project.description;

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project && project.owner.toString() === req.user._id.toString()) {
      await project.deleteOne();
      res.json({ message: 'Project removed' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
};
