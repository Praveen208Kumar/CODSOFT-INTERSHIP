import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { Plus, Trash2, CheckCircle, Circle, Clock, ArrowLeft } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', deadline: '', status: 'To Do' });

  useEffect(() => {
    fetchProjectAndTasks();
  }, [id]);

  const fetchProjectAndTasks = async () => {
    try {
      const projectRes = await API.get(`/projects/${id}`);
      setProject(projectRes.data);

      const tasksRes = await API.get(`/tasks/project/${id}`);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error('Failed to fetch project details', err);
      navigate('/');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await API.post('/tasks', { ...newTask, project: id });
      setNewTask({ title: '', description: '', deadline: '', status: 'To Do' });
      setShowTaskForm(false);
      fetchProjectAndTasks();
    } catch (err) {
      console.error('Failed to create task', err);
    }
  };

  const handleUpdateTaskStatus = async (taskId, currentStatus) => {
    const statusOrder = ['To Do', 'In Progress', 'Done'];
    const nextStatus = statusOrder[(statusOrder.indexOf(currentStatus) + 1) % statusOrder.length];
    
    try {
      await API.put(`/tasks/${taskId}`, { status: nextStatus });
      fetchProjectAndTasks();
    } catch (err) {
      console.error('Failed to update task status', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${taskId}`);
        fetchProjectAndTasks();
      } catch (err) {
        console.error('Failed to delete task', err);
      }
    }
  };

  const calculateProgress = () => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter(task => task.status === 'Done').length;
    return Math.round((completedTasks / tasks.length) * 100);
  };

  if (!project) return <div className="text-center py-12">Loading...</div>;

  return (
    <div className="py-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition"
      >
        <ArrowLeft size={20} />
        Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-lg shadow-md mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{project.title}</h1>
            <p className="text-gray-600">{project.description}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-gray-500 mb-1">Overall Progress</div>
            <div className="text-2xl font-bold text-blue-600">{calculateProgress()}%</div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${calculateProgress()}%` }}
          ></div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Tasks</h2>
        <button
          onClick={() => setShowTaskForm(!showTaskForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          <Plus size={20} />
          Add Task
        </button>
      </div>

      {showTaskForm && (
        <form onSubmit={handleCreateTask} className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Task Title</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">Deadline</label>
              <input
                type="date"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newTask.deadline}
                onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-medium">Description</label>
            <textarea
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowTaskForm(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Create Task
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task._id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
            <button
              onClick={() => handleUpdateTaskStatus(task._id, task.status)}
              className={`flex-shrink-0 transition ${task.status === 'Done' ? 'text-green-500' : 'text-gray-400'}`}
            >
              {task.status === 'Done' ? <CheckCircle size={28} /> : task.status === 'In Progress' ? <Clock className="text-orange-400" size={28} /> : <Circle size={28} />}
            </button>
            <div className="flex-grow">
              <h4 className={`text-lg font-semibold ${task.status === 'Done' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {task.title}
              </h4>
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                {task.deadline && (
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {new Date(task.deadline).toLocaleDateString()}
                  </span>
                )}
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  task.status === 'Done' ? 'bg-green-100 text-green-700' :
                  task.status === 'In Progress' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {task.status}
                </span>
              </div>
            </div>
            <button
              onClick={() => handleDeleteTask(task._id)}
              className="text-gray-300 hover:text-red-500 transition"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {tasks.length === 0 && !showTaskForm && (
          <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg">
            No tasks found for this project.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
