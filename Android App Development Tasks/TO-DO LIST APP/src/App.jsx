import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { CheckCircle, ListTodo } from 'lucide-react'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo_tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t))
    setEditingTask(null)
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
            <ListTodo className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">FocusFlow</h1>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8 mb-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            {editingTask ? 'Refine Task' : 'Capture New Task'}
          </h2>
          <TaskForm 
            onSave={editingTask ? updateTask : addTask} 
            editingTask={editingTask} 
            onCancel={() => setEditingTask(null)} 
          />
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              Current Missions
              <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-full">
                {tasks.filter(t => !t.completed).length}
              </span>
            </h2>
          </div>
          <TaskList 
            tasks={tasks} 
            onDelete={deleteTask} 
            onToggle={toggleComplete} 
            onEdit={setEditingTask} 
          />
        </div>
      </div>
    </div>
  )
}

export default App
