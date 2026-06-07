import { useState, useEffect } from 'react'
import { Plus, X, Save } from 'lucide-react'

function TaskForm({ onSave, editingTask, onCancel }) {
  const [task, setTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  })

  useEffect(() => {
    if (editingTask) {
      setTask(editingTask)
    } else {
      setTask({ title: '', description: '', priority: 'medium', dueDate: '' })
    }
  }, [editingTask])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!task.title.trim()) return
    onSave(task)
    setTask({ title: '', description: '', priority: 'medium', dueDate: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2 col-span-full">
          <label className="text-sm font-semibold text-slate-600 ml-1">Title</label>
          <input
            type="text"
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={task.title}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            required
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-600 ml-1">Priority</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none bg-white"
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-600 ml-1">Due Date</label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={task.dueDate}
            onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
          />
        </div>

        <div className="space-y-2 col-span-full">
          <label className="text-sm font-semibold text-slate-600 ml-1">Description (Optional)</label>
          <textarea
            placeholder="Add some details..."
            rows="2"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
            value={task.description}
            onChange={(e) => setTask({ ...task, description: e.target.value })}
          ></textarea>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2"
        >
          {editingTask ? <Save size={18} /> : <Plus size={20} />}
          {editingTask ? 'Save Changes' : 'Add Task'}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <X size={18} />
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
