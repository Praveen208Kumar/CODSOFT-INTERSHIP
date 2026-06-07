const Task = require('../models/Task');
const Project = require('../models/Project');




const getTasksByProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project || project.owner.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const tasks = await Task.find({ project: req.params.projectId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const createTask = async (req, res) => {
  const { title, description, status, deadline, assignedTo, project: projectId } = req.body;

  try {
    const project = await Project.findById(projectId);
    if (!project || project.owner.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const task = new Task({
      title,
      description,
      status,
      deadline,
      assignedTo,
      project: projectId,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};




const updateTask = async (req, res) => {
  const { title, description, status, deadline, assignedTo } = req.body;

  try {
    const task = await Task.findById(req.params.id).populate('project');

    if (task && task.project.owner.toString() === req.user._id.toString()) {
      task.title = title || task.title;
      task.description = description || task.description;
      task.status = status || task.status;
      task.deadline = deadline || task.deadline;
      task.assignedTo = assignedTo || task.assignedTo;

      const updatedTask = await task.save();
      res.json(updatedTask);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('project');

    if (task && task.project.owner.toString() === req.user._id.toString()) {
      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasksByProject,
  createTask,
  updateTask,
  deleteTask,
};
