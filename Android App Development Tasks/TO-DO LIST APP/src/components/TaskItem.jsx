import { Trash2, Edit3, Calendar, Flag } from 'lucide-react'

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const priorityColors = {
    low: 'bg-emerald-100 text-emerald-700',
    medium: 'bg-amber-100 text-amber-700',
    high: 'bg-rose-100 text-rose-700'
  }

  return (
    <div className={`group flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 ${
      task.completed 
      ? 'bg-slate-50 border-slate-100 opacity-60' 
      : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-100'
    }`}>
      <button
        onClick={() => onToggle(task.id)}
        className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
          task.completed 
          ? 'bg-indigo-600 border-indigo-600' 
          : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        {task.completed && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className={`text-lg font-bold truncate transition-all ${
            task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
          }`}>
            {task.title}
          </h3>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className={`text-sm mb-3 line-clamp-2 ${task.completed ? 'text-slate-300' : 'text-slate-500'}`}>
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Calendar size={14} />
              {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
        >
          <Edit3 size={18} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}

export default TaskItem
